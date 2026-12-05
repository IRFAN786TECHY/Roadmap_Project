from datetime import date
from typing import Dict, List


QUOTES = [
    {"text": "Discipline is choosing between what you want now and what you want most.", "author": "Abraham Lincoln"},
    {"text": "Amateurs sit and wait for inspiration; the rest of us just get up and go to work.", "author": "Stephen King"},
    {"text": "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", "author": "Will Durant"},
    {"text": "Simplicity is prerequisite for reliability.", "author": "Edsger W. Dijkstra"},
    {"text": "First, solve the problem. Then, write the code.", "author": "John Johnson"},
    {"text": "Success is the sum of small efforts, repeated day in and day out.", "author": "Robert Collier"},
    {"text": "Programs must be written for people to read, and only incidentally for machines to execute.", "author": "Harold Abelson"},
]


def get_daily_quote() -> dict:
    idx = date.today().toordinal() % len(QUOTES)
    return QUOTES[idx]


HR_QUESTIONS = [
    {
        "id": "hr_intro",
        "category": "Introduction",
        "question": "Walk me through your resume and tell me why this domain excites you.",
        "tip": "Keep it to 90 seconds: Current degree/projects -> Key technical strengths -> Why this role & company.",
    },
    {
        "id": "hr_challenge",
        "category": "Problem Solving (STAR)",
        "question": "Tell me about a tough technical bug or project blocker you solved under pressure.",
        "tip": "Focus 60% of your answer on the debugging Actions you took and the measurable Result.",
    },
    {
        "id": "hr_conflict",
        "category": "Teamwork (STAR)",
        "question": "Describe a disagreement you had with a teammate and how you resolved it.",
        "tip": "Show empathy, objective data/benchmarks used to decide, and a positive collaborative outcome.",
    },
    {
        "id": "hr_failure",
        "category": "Ownership",
        "question": "Tell me about a time you missed a deadline or made a mistake. What did you change?",
        "tip": "Own the mistake directly without blaming others, and explain the system/habit you implemented afterward.",
    },
    {
        "id": "hr_weakness",
        "category": "Self-Awareness",
        "question": "What is one area of your engineering skill set you are actively improving right now?",
        "tip": "Pick a real technical or communication gap and show concrete proof of how you are closing it.",
    },
    {
        "id": "hr_why_us",
        "category": "Company Fit",
        "question": "Why should we hire you over other graduating candidates?",
        "tip": "Connect your 90-day preparation consistency, shipped projects, and domain depth to their team's needs.",
    },
]


APTITUDE_QUESTIONS = [
    {
        "id": "apt_q1",
        "category": "Quantitative",
        "question": "A candidate solves 60% of 50 coding problems correctly and 80% of the next 50 problems. What is the overall accuracy?",
        "options": ["68%", "70%", "72%", "75%"],
        "correct_index": 1,
        "explanation": "(0.60 × 50 + 0.80 × 50) / 100 = (30 + 40) / 100 = 70%.",
    },
    {
        "id": "apt_q2",
        "category": "Quantitative",
        "question": "Server A processes a batch in 12 minutes and Server B in 18 minutes. Working together, how long will one batch take?",
        "options": ["6.5 mins", "7.2 mins", "8.0 mins", "9.0 mins"],
        "correct_index": 1,
        "explanation": "Combined rate = 1/12 + 1/18 = 5/36 per minute -> 36/5 = 7.2 minutes.",
    },
    {
        "id": "apt_q3",
        "category": "Quantitative",
        "question": "In how many ways can 4 distinct tasks be assigned to 4 engineers if each engineer gets exactly one task?",
        "options": ["16", "24", "64", "256"],
        "correct_index": 1,
        "explanation": "4! = 4 × 3 × 2 × 1 = 24 permutations.",
    },
    {
        "id": "apt_l1",
        "category": "Logical Reasoning",
        "question": "Find the next number in the sequence: 3, 7, 15, 31, 63, ?",
        "options": ["95", "115", "127", "131"],
        "correct_index": 2,
        "explanation": "Each term is 2×prev + 1: 63 × 2 + 1 = 127.",
    },
    {
        "id": "apt_l2",
        "category": "Logical Reasoning",
        "question": "All microservices are APIs. Some APIs are public. Which conclusion MUST follow?",
        "options": [
            "All microservices are public",
            "Some microservices are public",
            "No microservice is public",
            "None of the above necessarily follows",
        ],
        "correct_index": 3,
        "explanation": "Public APIs could be entirely disjoint from microservices, so none of the first three is guaranteed.",
    },
    {
        "id": "apt_l3",
        "category": "Logical Reasoning",
        "question": "In a row of 25 students, Rohan is 9th from the left. What is his position from the right?",
        "options": ["15th", "16th", "17th", "18th"],
        "correct_index": 2,
        "explanation": "Position from right = 25 - 9 + 1 = 17th.",
    },
    {
        "id": "apt_v1",
        "category": "Verbal",
        "question": "Choose the most concise, active-voice revision: 'The latency was reduced by the caching layer that was built by me.'",
        "options": [
            "I built a caching layer that reduced latency.",
            "Latency reduction happened because of my caching layer.",
            "A caching layer was built by me to reduce latency.",
            "Reducing latency was done via a caching layer I made.",
        ],
        "correct_index": 0,
        "explanation": "Active voice ('I built...') is direct, clear, and preferred in technical resumes and interviews.",
    },
    {
        "id": "apt_v2",
        "category": "Verbal",
        "question": "Select the word closest in meaning to 'IDEMPOTENT' in API design:",
        "options": [
            "Encrypted end-to-end",
            "Producing the same state despite repeated identical calls",
            "Running asynchronously in the background",
            "Strictly rate-limited per user",
        ],
        "correct_index": 1,
        "explanation": "An idempotent operation yields the same server state whether executed once or multiple times.",
    },
]


RESUME_CHECKLIST = [
    {
        "id": "res_1page",
        "category": "Formatting",
        "title": "Single-Page ATS-Friendly Layout",
        "detail": "Clean 1-column monochrome layout with standard headings and zero skill-bar graphics.",
    },
    {
        "id": "res_xyz",
        "category": "Impact Bullets",
        "title": "Every Bullet Follows Action + Tech + Quantified Metric",
        "detail": "Replace 'Worked on API' with 'Engineered FastAPI service reducing p95 latency by 38%'.",
    },
    {
        "id": "res_projects",
        "category": "Projects",
        "title": "Top 2–3 Domain-Aligned Projects with Live & GitHub Links",
        "detail": "Ensure every project matches your target placement domain and has a clean README.",
    },
    {
        "id": "res_skills",
        "category": "Keywords",
        "title": "Grouped Technical Skills Matching Job Descriptions",
        "detail": "Organize into Languages, Frameworks, Databases, Cloud/DevOps without clutter.",
    },
    {
        "id": "res_links",
        "category": "Header",
        "title": "Verified Email, Phone, LinkedIn, GitHub & Portfolio Links",
        "detail": "Click-test every hyperlink in the exported PDF before applying.",
    },
    {
        "id": "res_proof",
        "category": "Quality",
        "title": "Zero Typos, Consistent Tenses & Uniform Date Formatting",
        "detail": "Past tense for completed internships/projects; present tense for ongoing work.",
    },
]


DOMAIN_CODING_CHALLENGES: Dict[str, List[dict]] = {
    "Data Analyst": [
        {
            "id": "da_c1",
            "title": "Top 3 Products by Monthly Revenue (SQL / Python)",
            "difficulty": "Medium",
            "topic": "Window Functions & Ranking",
            "prompt": "Given a list of order records (product, month, revenue), return the top 3 revenue-generating products per month, breaking ties deterministically.",
            "sample_input": "[('SQL Guide', '2026-01', 500), ('BI Kit', '2026-01', 900), ...]",
            "sample_output": "{'2026-01': [('BI Kit', 900), ('SQL Guide', 500), ...]}",
            "starter_code": "def top_products_by_month(orders):\n    # Aggregate revenue by (month, product) and rank top 3\n    pass\n",
            "solution_hint": "Aggregate totals using a dictionary/GROUP BY, then sort descending per month or apply DENSE_RANK() OVER (PARTITION BY month ORDER BY SUM(revenue) DESC).",
        },
        {
            "id": "da_c2",
            "title": "7-Day Rolling Active Users",
            "difficulty": "Medium",
            "topic": "Time-Series Aggregation",
            "prompt": "Compute a 7-day rolling average of daily active users from a sorted daily metrics list.",
            "sample_input": "[120, 140, 135, 160, 180, 200, 190, 210]",
            "sample_output": "[..., 160.71, 173.57]",
            "starter_code": "def rolling_7d_avg(daily_counts):\n    # Use a sliding window of size 7\n    pass\n",
            "solution_hint": "Maintain a running sum over a 7-element sliding window in O(N) time and O(1) extra space.",
        },
        {
            "id": "da_c3",
            "title": "Deduplicate Customer Emails Safely",
            "difficulty": "Easy",
            "topic": "Data Hygiene",
            "prompt": "Normalize whitespace and casing, then return the first-seen record for each unique email address.",
            "sample_input": "[' Alice@Mail.com ', 'alice@mail.com', 'bob@mail.com']",
            "sample_output": "['alice@mail.com', 'bob@mail.com']",
            "starter_code": "def dedupe_emails(emails):\n    pass\n",
            "solution_hint": "Normalize with `.strip().lower()` and track seen values in a `set` while preserving insertion order.",
        },
    ],
    "Frontend Developer": [
        {
            "id": "fe_c1",
            "title": "Implement `debounce(fn, delay)` with Cancel",
            "difficulty": "Medium",
            "topic": "Closures & Timers",
            "prompt": "Write a JavaScript `debounce` function that delays invoking `fn` until `delay` ms have elapsed since the last call, and exposes `.cancel()`.",
            "sample_input": "const search = debounce(fetchResults, 300);",
            "sample_output": "Only triggers once 300ms after user stops typing",
            "starter_code": "function debounce(fn, delay) {\n  let timerId = null;\n  // Return debounced function + .cancel()\n}\n",
            "solution_hint": "Capture `timerId` in closure, `clearTimeout(timerId)` on each call, and schedule `setTimeout(() => fn.apply(this, args), delay)`.",
        },
        {
            "id": "fe_c2",
            "title": "Deep Flatten Nested Menu Tree",
            "difficulty": "Easy",
            "topic": "Recursion & DOM Trees",
            "prompt": "Flatten an arbitrarily nested array of route objects or arrays into a single flat array preserving order.",
            "sample_input": "[1, [2, [3, 4]], 5]",
            "sample_output": "[1, 2, 3, 4, 5]",
            "starter_code": "function flatten(arr) {\n  // Iterative stack or recursive reducer\n}\n",
            "solution_hint": "Use recursion or an explicit stack (`while (stack.length)`) to avoid call-stack overflow on deep trees.",
        },
        {
            "id": "fe_c3",
            "title": "Custom `Promise.all` Implementation",
            "difficulty": "Medium",
            "topic": "Async JavaScript",
            "prompt": "Implement `promiseAll(promises)` that resolves with ordered results when all settle, or rejects immediately on first rejection.",
            "sample_input": "[Promise.resolve(1), Promise.resolve(2)]",
            "sample_output": "Promise<[1, 2]>",
            "starter_code": "function promiseAll(items) {\n  return new Promise((resolve, reject) => {\n    // Track completed count and preserve indices\n  });\n}\n",
            "solution_hint": "Handle empty input immediately (`resolve([])`), wrap values with `Promise.resolve(item)`, store at `results[idx]`, and track `completed === items.length`.",
        },
    ],
}


def get_coding_challenges(domain: str) -> List[dict]:
    if domain in DOMAIN_CODING_CHALLENGES:
        return DOMAIN_CODING_CHALLENGES[domain]
    return [
        {
            "id": f"{domain.lower().replace(' ', '_')}_c1",
            "title": f"{domain}: Rate Limiter Token Bucket / Sliding Window",
            "difficulty": "Medium",
            "topic": "Hashing & Sliding Window",
            "prompt": f"Design a clean request rate limiter for a {domain} service that allows at most `K` requests per `W` seconds per user ID.",
            "sample_input": "K = 3, W = 10, requests = [(u1, 1), (u1, 2), (u1, 5), (u1, 7)]",
            "sample_output": "[True, True, True, False]",
            "starter_code": "from collections import deque\n\nclass RateLimiter:\n    def allow(self, user_id: str, timestamp: int) -> bool:\n        pass\n",
            "solution_hint": "Maintain a `deque` of timestamps per `user_id`. Pop timestamps `<= timestamp - W`, then allow if `len(q) < K`.",
        },
        {
            "id": f"{domain.lower().replace(' ', '_')}_c2",
            "title": "Two Sum & Index Pair Optimization",
            "difficulty": "Easy",
            "topic": "Arrays & HashMaps",
            "prompt": "Given an integer array `nums` and integer `target`, return indices of the two numbers adding up to `target` in O(N) time.",
            "sample_input": "nums = [2, 7, 11, 15], target = 9",
            "sample_output": "[0, 1]",
            "starter_code": "def two_sum(nums, target):\n    seen = {}\n    # Single pass complement lookup\n",
            "solution_hint": "Store `num -> index` in a dictionary. Check `target - num in seen` before inserting current index.",
        },
        {
            "id": f"{domain.lower().replace(' ', '_')}_c3",
            "title": "LRU Cache (O(1) Get & Put)",
            "difficulty": "Medium",
            "topic": "Design & Doubly Linked List",
            "prompt": "Implement an Least Recently Used (LRU) cache supporting O(1) `get(key)` and `put(key, value)` with capacity eviction.",
            "sample_input": "capacity=2 -> put(1,1), put(2,2), get(1), put(3,3) -> evicts 2",
            "sample_output": "get(2) returns -1",
            "starter_code": "from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity: int):\n        pass\n",
            "solution_hint": "Combine a HashMap with a Doubly Linked List (or `OrderedDict.move_to_end` + `popitem(last=False)`) for O(1) operations.",
        },
    ]


def get_technical_questions(domain: str) -> List[dict]:
    slug = domain.lower().replace(" ", "_")
    base = [
        {
            "id": f"{slug}_tq1",
            "topic": f"{domain} Fundamentals",
            "difficulty": "Core",
            "question": f"What are the most critical foundational principles every {domain} must get right in production?",
            "answer": f"Reliability, reproducibility, clear data/interface contracts, observability, and clean separation of concerns tailored to {domain} workloads.",
        },
        {
            "id": f"{slug}_tq2",
            "topic": "Databases & Storage",
            "difficulty": "Intermediate",
            "question": "When does a B-Tree index speed up reads, and when can excessive indexing hurt write performance?",
            "answer": "B-Tree indexes accelerate equality and range filters (WHERE/JOIN/ORDER BY) from O(N) to O(log N), but every INSERT/UPDATE/DELETE must update each index, increasing write amplification and storage.",
        },
        {
            "id": f"{slug}_tq3",
            "topic": "Performance & Scaling",
            "difficulty": "Intermediate",
            "question": "How do you diagnose and resolve a sudden p95 latency spike in a production service?",
            "answer": "Inspect telemetry in order: recent deploys, error rates, DB slow-query logs (missing indexes/N+1 queries), connection pool saturation, downstream timeouts, and CPU/memory throttling.",
        },
        {
            "id": f"{slug}_tq4",
            "topic": "Architecture & Tradeoffs",
            "difficulty": "Advanced",
            "question": f"Explain a major architectural tradeoff you made in one of your {domain} projects and what you would change at 100x scale.",
            "answer": "Walk through your chosen stack, why it fit current constraints (simplicity/velocity), and how you would introduce caching, async queues, partitioning, or read replicas at 100x load.",
        },
        {
            "id": f"{slug}_tq5",
            "topic": "Testing & Reliability",
            "difficulty": "Core",
            "question": "How do you balance unit tests, integration tests, and end-to-end verification before shipping?",
            "answer": "Fast unit tests cover pure business logic and edge cases; integration tests verify real DB/API contracts; minimal E2E smoke tests guard critical user flows in CI.",
        },
        {
            "id": f"{slug}_tq6",
            "topic": "Security",
            "difficulty": "Intermediate",
            "question": "How do you prevent SQL injection, broken access control, and credential leaks in modern applications?",
            "answer": "Always use parameterized queries/ORMs, enforce server-side ownership checks on every resource, store secrets in env/vaults (never Git), and hash passwords with bcrypt/argon2.",
        },
    ]

    domain_specific = {
        "Data Analyst": {
            "id": "da_tq_spec",
            "topic": "SQL & Analytics",
            "difficulty": "Intermediate",
            "question": "Explain the difference between ROW_NUMBER(), RANK(), and DENSE_RANK() with a tie example.",
            "answer": "For values [100, 100, 90]: ROW_NUMBER gives 1,2,3; RANK gives 1,1,3 (skips 2); DENSE_RANK gives 1,1,2 (no gap).",
        },
        "AI Engineer": {
            "id": "ai_tq_spec",
            "topic": "RAG & Evaluation",
            "difficulty": "Advanced",
            "question": "Why does pure dense vector search fail on exact product SKUs or error codes, and how do you fix it?",
            "answer": "Dense embeddings capture semantics rather than exact lexical tokens. Combining BM25 sparse search + dense vector search via Reciprocal Rank Fusion (RRF) and a cross-encoder reranker solves both.",
        },
        "DevOps Engineer": {
            "id": "do_tq_spec",
            "topic": "Kubernetes",
            "difficulty": "Intermediate",
            "question": "Walk through how you debug a Kubernetes Pod stuck in CrashLoopBackOff.",
            "answer": "Run `kubectl describe pod` for events/OOMKilled/probe failures, check `kubectl logs --previous` for app stack traces, verify ConfigMap/Secret mounts, and confirm resource requests/limits.",
        },
    }
    if domain in domain_specific:
        base.insert(0, domain_specific[domain])
    return base


def get_domain_projects(domain: str) -> List[dict]:
    slug = domain.lower().replace(" ", "_")
    return [
        {
            "id": f"{slug}_p1",
            "tier": "Capstone 01 · Core Architecture",
            "title": f"Production {domain} Analytics & Automation Platform",
            "description": f"An end-to-end {domain} system featuring automated ingestion, validation, persistent PostgreSQL storage, and interactive telemetry.",
            "tech_stack": ["Python / Core Stack", "PostgreSQL", "REST API", "Docker", "Automated Tests"],
            "deliverables": [
                "Clean modular architecture with environment-based configuration",
                "PostgreSQL schema with indexed queries and repeatable seed script",
                "Comprehensive README with architecture diagram and benchmark metrics",
            ],
            "resume_bullet": f"Engineered a production-grade {domain} platform backed by PostgreSQL and automated CI tests, cutting manual processing time by 65%.",
        },
        {
            "id": f"{slug}_p2",
            "tier": "Capstone 02 · Real-Time / Scale",
            "title": f"High-Throughput {domain} Pipeline & Monitoring Suite",
            "description": f"Demonstrate concurrency, caching, and observability tailored to {domain} production bottlenecks.",
            "tech_stack": ["Redis Caching", "Async Workers", "Metrics & Logging", "Load Testing"],
            "deliverables": [
                "Benchmark comparison before and after caching/indexing optimization",
                "Graceful error handling, retries, and health-check endpoints",
                "Containerized local setup via Docker Compose",
            ],
            "resume_bullet": f"Optimized {domain} request pipeline using Redis caching and indexed queries, improving p95 throughput by 3.1x under load tests.",
        },
        {
            "id": f"{slug}_p3",
            "tier": "Capstone 03 · Placement Differentiator",
            "title": f"Interactive {domain} Portfolio Workbench & Case Study",
            "description": f"A live deployed tool solving a real student or developer workflow problem in {domain}, paired with a concise technical writeup.",
            "tech_stack": ["React / UI", "FastAPI / Backend", "Cloud Deployment", "CI/CD"],
            "deliverables": [
                "Live public URL with zero-config demo mode",
                "3-minute recorded walkthrough demonstrating real edge-case handling",
                "Clear Architecture Decision Record (ADR) explaining tradeoffs",
            ],
            "resume_bullet": f"Built and deployed an interactive {domain} web application with automated GitHub Actions CI/CD, serving 100% deterministic test coverage.",
        },
    ]


def get_mock_prompts(domain: str) -> List[dict]:
    return [
        {"round_type": "Technical", "prompt": f"Explain the core architecture of your strongest {domain} project and one bottleneck you resolved."},
        {"round_type": "Technical", "prompt": "Solve a sliding-window / hashing problem aloud: state brute force, optimize complexity, and trace edge cases."},
        {"round_type": "System Design", "prompt": f"Design a scalable {domain} service handling 10,000 requests/min with high availability and low p95 latency."},
        {"round_type": "System Design", "prompt": "How would you partition data, handle cache invalidation, and monitor failures in that design?"},
        {"round_type": "Behavioral / HR", "prompt": "Tell me about a time you took ownership of an ambiguous problem and delivered measurable impact."},
        {"round_type": "Behavioral / HR", "prompt": "Describe a technical disagreement with a teammate and how you reached consensus."},
    ]
