import os
import sys
import tempfile
from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

# Use an isolated SQLite temp file for automated unit verification of FastAPI routes & SQLAlchemy ORM
_tmp_db = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
_tmp_db.close()

os.environ["DATABASE_URL"] = f"sqlite:///{_tmp_db.name}"

from app.database import Base, get_db  # noqa: E402
from app.main import app  # noqa: E402
from app.migrations import run_migrations  # noqa: E402
from app.rate_limit import reset_rate_limiter  # noqa: E402

test_engine = create_engine(os.environ["DATABASE_URL"], connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=test_engine)
run_migrations(test_engine)


def override_get_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


app.dependency_overrides[get_db] = override_get_db


def run_verification():
    from fastapi.testclient import TestClient

    reset_rate_limiter()
    client = TestClient(app)

    # 1. Health + CORS check for http://localhost:5173
    r = client.get("/api/health", headers={"Origin": "http://localhost:5173"})
    assert r.status_code == 200, r.text
    assert r.json()["service"] == "CAREERPATH 90"
    assert r.headers.get("access-control-allow-origin") == "http://localhost:5173"
    assert r.headers.get("access-control-allow-credentials") == "true"

    # 2. GUEST: Generate 90-day roadmap WITHOUT authentication
    guest_gen = client.post(
        "/api/roadmaps/generate",
        json={
            "domain": "Software Engineer",
            "duration_days": 90,
            "skill_level": "Intermediate",
            "daily_hours": "2 Hours",
        },
    )
    assert guest_gen.status_code == 201, guest_gen.text
    guest_rm = guest_gen.json()
    assert guest_rm["is_guest"] is True
    assert guest_rm["id"] is None
    assert guest_rm["client_roadmap_id"]
    assert guest_rm["duration_days"] == 90
    assert len(guest_rm["days"]) == 90

    # Guest PDF export works without authentication
    guest_pdf = client.post(
        "/api/roadmaps/guest/pdf",
        json={
            "domain": guest_rm["domain"],
            "duration_days": guest_rm["duration_days"],
            "skill_level": guest_rm["skill_level"],
            "daily_hours": guest_rm["daily_hours"],
            "days": guest_rm["days"],
        },
    )
    assert guest_pdf.status_code == 200
    assert guest_pdf.content[:5] == b"%PDF-"

    # Guest optional-auth practice catalog endpoints work without auth
    assert client.get("/api/practice/coding?domain=Software%20Engineer").status_code == 200
    assert client.get("/api/practice/technical?domain=Software%20Engineer").status_code == 200
    assert client.get("/api/practice/hr").status_code == 200
    assert client.get("/api/practice/aptitude?category=All").status_code == 200
    assert client.get("/api/practice/projects?domain=Software%20Engineer").status_code == 200
    assert client.get("/api/practice/resume").status_code == 200
    assert client.get("/api/practice/mock-interviews?domain=Software%20Engineer").status_code == 200

    # Guest CareerBuddy works without auth
    cb_guest = client.post(
        "/api/chat/careerbuddy",
        json={"message": "How should I structure my resume?", "domain": "Software Engineer"},
    )
    assert cb_guest.status_code == 200, cb_guest.text
    assert cb_guest.json()["authenticated"] is False
    assert len(cb_guest.json()["reply"]) > 20

    # 3. Sign Up (/api/auth/signup) sets httpOnly cookies & returns token
    r = client.post(
        "/api/auth/signup",
        json={"full_name": "Aarav Test", "email": "aarav@example.com", "password": "Password123"},
    )
    assert r.status_code == 201, r.text
    token = r.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    assert "cp90_access_token" in r.cookies
    assert "cp90_refresh_token" in r.cookies

    # Duplicate signup returns safe conflict message
    dup = client.post(
        "/api/auth/signup",
        json={"full_name": "Aarav Clone", "email": "aarav@example.com", "password": "Password123"},
    )
    assert dup.status_code == 409

    # 4. Guest-to-account migration (idempotent!)
    guest_rm["days"][0]["is_completed"] = True
    guest_rm["days"][0]["user_notes"] = "Guest day 1 note"
    migrate_payload = {
        "roadmap": {
            "client_roadmap_id": guest_rm["client_roadmap_id"],
            "domain": guest_rm["domain"],
            "duration_days": guest_rm["duration_days"],
            "skill_level": guest_rm["skill_level"],
            "daily_hours": guest_rm["daily_hours"],
            "days": guest_rm["days"],
        },
        "progress": {
            "coding": [{"challenge_id": "swe_two_sum", "domain": "Software Engineer", "code": "def two_sum(): pass", "solved": True}],
            "technical": {"swe_t1": True},
            "hr": {"hr_intro": "My STAR intro"},
            "aptitude": [{"client_attempt_id": "att_1", "category": "All", "score": 5, "total": 6}],
            "projects": {"swe_p1": "In Progress"},
            "resume_items": {"res_1": True},
            "resume_bullets": ["Built a placement engine reducing prep overhead by 40%."],
            "mock_interviews": [{"client_session_id": "mock_1", "domain": "Software Engineer", "round_type": "Technical", "score": 80, "notes": "Solid", "duration_minutes": 10}],
            "learning_history": [{"client_event_id": "ev_1", "event_type": "day_completed", "title": "Completed Day 1", "domain": "Software Engineer"}],
        },
        "preferences": {"domain": "Software Engineer", "daily_hours": "2 Hours"},
        "conflict_resolution": "ask",
    }
    mig1 = client.post("/api/guest/migrate", headers=headers, json=migrate_payload)
    assert mig1.status_code == 200, mig1.text
    assert mig1.json()["status"] == "migrated"
    assert mig1.json()["migrated_counts"]["roadmaps_created"] == 1
    assert mig1.json()["migrated_counts"]["quizzes_merged"] == 1

    # Run migration a second time with same IDs -> strictly idempotent, no duplicates
    mig2 = client.post("/api/guest/migrate", headers=headers, json=migrate_payload)
    assert mig2.status_code == 200, mig2.text
    assert mig2.json()["status"] == "migrated"
    assert mig2.json()["migrated_counts"]["roadmaps_created"] == 0
    assert mig2.json()["migrated_counts"]["quizzes_merged"] == 0

    # Conflict check when migrating a DIFFERENT guest roadmap while account already has one
    other_rm = dict(guest_rm)
    other_rm["client_roadmap_id"] = "rm_second_guest_track"
    other_rm["domain"] = "AI Engineer"
    conflict_res = client.post(
        "/api/guest/migrate",
        headers=headers,
        json={"roadmap": other_rm, "conflict_resolution": "ask"},
    )
    assert conflict_res.status_code == 200
    assert conflict_res.json()["status"] == "conflict"

    # Resolve conflict with keep_both -> both roadmaps exist
    keep_res = client.post(
        "/api/guest/migrate",
        headers=headers,
        json={"roadmap": other_rm, "conflict_resolution": "keep_both"},
    )
    assert keep_res.status_code == 200
    assert keep_res.json()["status"] == "migrated"
    assert len(client.get("/api/roadmaps", headers=headers).json()) == 2

    # 5. Signin + Refresh + Forgot Password + Logout
    bad_r = client.post(
        "/api/auth/signin",
        json={"email": "aarav@example.com", "password": "WrongPassword1"},
    )
    assert bad_r.status_code == 401
    assert bad_r.json()["detail"] == "Invalid email or password."

    good_r = client.post(
        "/api/auth/signin",
        json={"email": "aarav@example.com", "password": "Password123", "remember_me": True},
    )
    assert good_r.status_code == 200, good_r.text

    ref_r = client.post("/api/auth/refresh")
    assert ref_r.status_code == 200, ref_r.text

    fp_unknown = client.post("/api/auth/forgot-password", json={"email": "nobody@example.com"})
    fp_known = client.post("/api/auth/forgot-password", json={"email": "aarav@example.com"})
    assert fp_unknown.status_code == 200 and fp_known.status_code == 200
    # Safe non-enumerating responses must match identically
    assert fp_unknown.json()["message"] == fp_known.json()["message"]

    # 6. Registered user roadmap, practice, history & analytics
    r = client.post(
        "/api/roadmaps/generate",
        headers=headers,
        json={
            "domain": "AI Engineer",
            "duration_days": 90,
            "skill_level": "Intermediate",
            "daily_hours": "2 Hours",
        },
    )
    assert r.status_code == 201, r.text
    rm = r.json()
    assert rm["is_guest"] is False
    rm_id = rm["id"]

    r = client.post(
        f"/api/roadmaps/{rm_id}/days/1/toggle",
        headers=headers,
        json={"completed": True, "notes": "Completed Day 1 notes"},
    )
    assert r.status_code == 200, r.text
    assert r.json()["is_completed"] is True

    coding = client.get("/api/practice/coding?domain=AI%20Engineer", headers=headers).json()["items"]
    assert len(coding) >= 3
    assert client.post(f"/api/practice/coding/{coding[0]['id']}/solve", headers=headers, json={"code": "print(1)"}).status_code == 200

    tech = client.get("/api/practice/technical?domain=AI%20Engineer", headers=headers).json()["items"]
    assert client.post(f"/api/practice/technical/{tech[0]['id']}/toggle", headers=headers).status_code == 200

    hr = client.get("/api/practice/hr", headers=headers).json()["items"]
    assert client.put(f"/api/practice/hr/{hr[0]['id']}", headers=headers, json={"answer": "STAR response"}).status_code == 200

    apt = client.get("/api/practice/aptitude?category=All", headers=headers).json()["items"]
    assert client.post("/api/practice/aptitude/submit", headers=headers, json={"category": "All", "score": 6, "total": len(apt)}).status_code == 200

    proj = client.get("/api/practice/projects?domain=AI%20Engineer", headers=headers).json()["items"]
    assert client.put(f"/api/practice/projects/{proj[0]['id']}", headers=headers, json={"status": "In Progress"}).status_code == 200

    res = client.get("/api/practice/resume", headers=headers).json()
    assert client.post(f"/api/practice/resume/{res['items'][0]['id']}/toggle", headers=headers).status_code == 200
    assert client.put("/api/practice/resume/bullets", headers=headers, json={"bullets": ["Engineered RAG API."]}).status_code == 200

    assert client.post(
        "/api/practice/mock-interviews",
        headers=headers,
        json={"domain": "AI Engineer", "round_type": "Technical", "score": 85, "notes": "Good", "duration_minutes": 10},
    ).status_code == 200

    an = client.get("/api/analytics/dashboard", headers=headers)
    assert an.status_code == 200, an.text
    assert an.json()["placement_readiness_score"] > 0

    hist = client.get("/api/analytics/history", headers=headers)
    assert hist.status_code == 200, hist.text
    assert len(hist.json()["quiz_history"]) >= 2
    assert len(hist.json()["learning_history"]) >= 1

    pdf_res = client.get(f"/api/roadmaps/{rm_id}/pdf", headers=headers)
    assert pdf_res.status_code == 200
    assert pdf_res.content[:5] == b"%PDF-"

    # Logout clears session
    out_r = client.post("/api/auth/logout")
    assert out_r.status_code == 200

    # Rate limiter triggers 429 on excessive signin attempts
    for i in range(25):
        rl = client.post("/api/auth/signin", json={"email": "aarav@example.com", "password": "WrongPassword1"})
        if rl.status_code == 429:
            break
    else:
        raise AssertionError("Expected auth rate limiter to return HTTP 429")

    print("ALL HYBRID AUTH, GUEST MIGRATION, CAREERBUDDY & BACKEND ENDPOINTS VERIFIED SUCCESSFULLY!")


if __name__ == "__main__":
    try:
        run_verification()
    finally:
        test_engine.dispose()
        if os.path.exists(_tmp_db.name):
            os.remove(_tmp_db.name)
