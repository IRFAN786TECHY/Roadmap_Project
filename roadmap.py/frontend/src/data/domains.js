export const DOMAINS = [
  {
    id: 'Data Analyst',
    name: 'Data Analyst',
    tagline: 'SQL, Excel, BI Dashboards, Statistics & Storytelling',
    coreStack: ['SQL', 'Python/Pandas', 'Power BI / Tableau', 'Excel', 'Statistics'],
  },
  {
    id: 'Data Scientist',
    name: 'Data Scientist',
    tagline: 'Statistical Modeling, Feature Engineering, ML & Experimentation',
    coreStack: ['Python', 'Scikit-Learn', 'Statistics & A/B Testing', 'SQL', 'NLP/Modeling'],
  },
  {
    id: 'Machine Learning Engineer',
    name: 'Machine Learning Engineer',
    tagline: 'Production ML, Deep Learning, MLOps & Model Serving',
    coreStack: ['PyTorch', 'Scikit-Learn', 'MLflow', 'FastAPI', 'Docker'],
  },
  {
    id: 'AI Engineer',
    name: 'AI Engineer',
    tagline: 'LLMs, RAG Systems, Agents, Prompt Engineering & Evaluation',
    coreStack: ['LLMs & APIs', 'LangChain / LlamaIndex', 'Vector DBs', 'Python', 'Eval & Guardrails'],
  },
  {
    id: 'Python Developer',
    name: 'Python Developer',
    tagline: 'Core Python, OOP, DSA, FastAPI/Django & Async Systems',
    coreStack: ['Python 3.12', 'DSA', 'FastAPI / Django', 'PostgreSQL', 'Pytest'],
  },
  {
    id: 'Java Developer',
    name: 'Java Developer',
    tagline: 'Core Java, Collections, DSA, Spring Boot & Microservices',
    coreStack: ['Java 17+', 'DSA', 'Spring Boot', 'Hibernate/JPA', 'PostgreSQL'],
  },
  {
    id: 'Full Stack Developer',
    name: 'Full Stack Developer',
    tagline: 'React, TypeScript, Node/FastAPI, SQL & Cloud Deployment',
    coreStack: ['React', 'Tailwind CSS', 'Node.js / FastAPI', 'PostgreSQL', 'System Design'],
  },
  {
    id: 'Frontend Developer',
    name: 'Frontend Developer',
    tagline: 'Modern JavaScript, React, Performance, Accessibility & State',
    coreStack: ['HTML/CSS', 'JavaScript/TS', 'React', 'Next.js', 'Web Performance'],
  },
  {
    id: 'Backend Developer',
    name: 'Backend Developer',
    tagline: 'APIs, Distributed Systems, Databases, Caching & Security',
    coreStack: ['REST & GraphQL', 'PostgreSQL', 'Redis', 'Docker', 'System Design'],
  },
  {
    id: 'Software Engineer',
    name: 'Software Engineer',
    tagline: 'DSA, Problem Solving, OS/DBMS/CN, OOP & System Design',
    coreStack: ['DSA & Algorithms', 'OOP & Design Patterns', 'OS / DBMS / CN', 'SQL', 'LLD & HLD'],
  },
  {
    id: 'Data Engineer',
    name: 'Data Engineer',
    tagline: 'ETL/ELT Pipelines, Spark, Airflow, Warehousing & Streaming',
    coreStack: ['SQL', 'Python', 'Apache Spark', 'Airflow / dbt', 'Cloud Data Warehouses'],
  },
  {
    id: 'Cybersecurity',
    name: 'Cybersecurity',
    tagline: 'Network Security, OWASP, Pentesting, SIEM & AppSec',
    coreStack: ['Linux & Networking', 'OWASP Top 10', 'Burp Suite / Nmap', 'SIEM / SOC', 'Cryptography'],
  },
  {
    id: 'Cloud Engineer',
    name: 'Cloud Engineer',
    tagline: 'AWS/GCP Architecture, IAM, Networking, Serverless & IaC',
    coreStack: ['AWS / GCP', 'Linux & Networking', 'Terraform', 'IAM & Security', 'Serverless'],
  },
  {
    id: 'DevOps Engineer',
    name: 'DevOps Engineer',
    tagline: 'CI/CD, Docker, Kubernetes, Terraform, Monitoring & SRE',
    coreStack: ['Linux & Bash', 'Docker', 'Kubernetes', 'GitHub Actions', 'Prometheus/Grafana'],
  },
];

export const DURATION_PRESETS = [
  { label: '30 Days', value: 30, desc: 'Intensive sprint' },
  { label: '60 Days', value: 60, desc: 'Balanced prep' },
  { label: '90 Days', value: 90, desc: 'Recommended standard' },
  { label: '120 Days', value: 120, desc: 'Deep mastery track' },
];

export const SKILL_LEVELS = [
  { id: 'Beginner', label: 'Beginner', desc: 'Starting from fundamentals' },
  { id: 'Intermediate', label: 'Intermediate', desc: 'Know basics, need structure' },
  { id: 'Advanced', label: 'Advanced', desc: 'Targeting top product offers' },
];

export const DAILY_HOURS = [
  { id: '1 Hour', label: '1 Hour', desc: 'Focused daily habit' },
  { id: '2 Hours', label: '2 Hours', desc: 'Consistent campus pace' },
  { id: '3 Hours', label: '3 Hours', desc: 'Accelerated mastery' },
  { id: '4+ Hours', label: '4+ Hours', desc: 'Full immersion mode' },
];

export const PHASE_META = [
  {
    phaseNumber: 1,
    code: 'PHASE 01',
    title: 'FOUNDATION',
    rangeLabel: 'Day 1–15',
    description: 'Core fundamentals, syntax fluency, CS essentials, and daily problem-solving habits.',
  },
  {
    phaseNumber: 2,
    code: 'PHASE 02',
    title: 'SKILL DEVELOPMENT',
    rangeLabel: 'Day 16–40',
    description: 'Deep specialization in domain frameworks, tooling, architecture, and core patterns.',
  },
  {
    phaseNumber: 3,
    code: 'PHASE 03',
    title: 'PRACTICAL PROJECTS',
    rangeLabel: 'Day 41–65',
    description: 'End-to-end production-grade builds, testing, deployment, and portfolio storytelling.',
  },
  {
    phaseNumber: 4,
    code: 'PHASE 04',
    title: 'PLACEMENT PREPARATION',
    rangeLabel: 'Day 66–90',
    description: 'Mock interviews, resume refinement, aptitude speed drills, HR STAR stories, and final readiness.',
  },
];
