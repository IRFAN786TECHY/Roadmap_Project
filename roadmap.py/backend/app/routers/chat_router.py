import json
from typing import Optional
import urllib.request
from fastapi import APIRouter, Depends

from ..auth import get_optional_current_user
from ..config import settings
from ..models import User
from ..schemas import CareerBuddyRequest

router = APIRouter(prefix="/api/chat", tags=["CareerBuddy"])


def _build_local_mentor_reply(payload: CareerBuddyRequest, user: Optional[User]) -> str:
    msg = payload.message.strip().lower()
    domain = payload.domain or "Software Engineer"
    level = payload.skill_level or "Intermediate"
    day_ctx = (
        f" (currently on Day {payload.current_day}: {payload.current_topic})"
        if payload.current_day and payload.current_topic
        else ""
    )
    greeting = f"{user.full_name.split()[0]}, " if user and user.full_name else ""

    if any(k in msg for k in ("resume", "ats", "bullet", "cv")):
        return (
            f"{greeting}for a strong {domain} resume:\n"
            "1. Keep it strictly 1 page and ATS-clean (standard headings, no multi-column tables).\n"
            "2. Rewrite every project bullet using the XYZ formula: Action Verb + What you built + Tech stack + Quantified impact (e.g., latency, accuracy, throughput).\n"
            "3. Put your top 2 domain-relevant projects above coursework—you can draft and copy bullets directly in the Resume Builder tab."
        )

    if any(k in msg for k in ("hr", "behavioral", "star", "introduce", "tell me about yourself")):
        return (
            f"{greeting}use the 90-second STAR structure for behavioral rounds:\n"
            "• Situation (15s): Context and stakes.\n"
            "• Task (15s): What you specifically owned.\n"
            "• Action (40s): Technical choices, tradeoffs, and collaboration.\n"
            "• Result (20s): Measurable outcome.\n"
            "Tip: Draft your answers for all 6 core HR prompts inside Interview Preparation -> HR Interview Prep."
        )

    if any(k in msg for k in ("aptitude", "quant", "logical", "verbal", "quiz", "test")):
        return (
            f"{greeting}for campus aptitude rounds, speed + accuracy matters most:\n"
            "• Quantitative: drill percentages, ratios, time-speed-distance, and permutations under a 60-second-per-question budget.\n"
            "• Logical & Verbal: eliminate two options first before solving deeply.\n"
            "Head to Interview Preparation -> Aptitude Practice to run timed category quizzes and review explanations."
        )

    if any(k in msg for k in ("interview", "mock", "dsa", "coding", "system design", "sql")):
        return (
            f"{greeting}here is a focused {domain} ({level}) interview tactic{day_ctx}:\n"
            "1. Clarify constraints & edge cases out loud before writing code.\n"
            "2. State a brute-force baseline and its Big-O complexity, then optimize step by step.\n"
            "3. Dry-run your solution on a small sample + an empty/boundary input.\n"
            "Practice this live using the 10-minute Mock Interview simulator and Coding Practice Arena."
        )

    if any(k in msg for k in ("plan", "schedule", "streak", "day", "today", "stuck", "overwhelmed")):
        return (
            f"{greeting}stay consistent with your {domain} track{day_ctx}:\n"
            "• Split each study block into 40% concepts, 40% hands-on implementation, and 20% interview Q&A recap.\n"
            "• If a day feels heavy, finish the Mini Assignment and write 2 bullet takeaways in Study Notes before marking it complete.\n"
            "Small daily wins compound across 30, 60, 90, or 120 days."
        )

    return (
        f"{greeting}I am CareerBuddy, your placement mentor for {domain} ({level}){day_ctx}.\n"
        "Ask me about:\n"
        "• Today's roadmap topic & study strategy\n"
        "• Coding / DSA & SQL interview approaches\n"
        "• STAR behavioral & HR answers\n"
        "• ATS resume bullets & project positioning\n"
        "• Aptitude prep & mock interview strategy"
    )


def _call_backend_llm(payload: CareerBuddyRequest) -> Optional[str]:
    """Call OpenAI-compatible chat endpoint if CAREERBUDDY_API_KEY is configured on the backend."""
    api_key = (settings.CAREERBUDDY_API_KEY or "").strip()
    if not api_key:
        return None

    system_prompt = (
        "You are CareerBuddy, a concise, practical campus placement mentor inside CAREERPATH 90. "
        f"The student is preparing for {payload.domain or 'Software Engineer'} at {payload.skill_level or 'Intermediate'} level. "
        + (
            f"They are currently on Day {payload.current_day}: {payload.current_topic}. "
            if payload.current_day and payload.current_topic
            else ""
        )
        + "Give actionable, structured guidance in under 140 words."
    )
    messages = [{"role": "system", "content": system_prompt}]
    for h in payload.history[-6:]:
        messages.append({"role": h.role, "content": h.content})
    messages.append({"role": "user", "content": payload.message})

    body = json.dumps(
        {
            "model": settings.CAREERBUDDY_MODEL or "gpt-4o-mini",
            "messages": messages,
            "temperature": 0.4,
            "max_tokens": 260,
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=body,
        headers={
            "Content-Type": "application/json",
            "Authorization": f"Bearer {api_key}",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            data = json.loads(resp.read().decode("utf-8"))
            return data["choices"][0]["message"]["content"].strip()
    except Exception:
        return None


@router.post("/careerbuddy")
def chat_with_careerbuddy(
    payload: CareerBuddyRequest,
    current_user: Optional[User] = Depends(get_optional_current_user),
):
    """
    CareerBuddy AI mentor endpoint.
    Works for BOTH guests and signed-in users; any external API key stays strictly on the backend.
    """
    llm_reply = _call_backend_llm(payload)
    if llm_reply:
        return {
            "reply": llm_reply,
            "mode": "ai",
            "authenticated": current_user is not None,
        }

    return {
        "reply": _build_local_mentor_reply(payload, current_user),
        "mode": "mentor",
        "authenticated": current_user is not None,
    }
