export const JOIN_DATE = new Date(2021, 10, 1); // 18-Nov-2021

export const ROLES = [
  "AI Automation Engineer",
  "Python & FastAPI Backend Developer",
  "Oracle SQL & PL/SQL Optimization Specialist",
  "Production Support & RCA Expert",
  "RAG & Qdrant Vector Search Builder",
];

export interface Project {
  id: string;
  cat: string;
  title: string;
  tagline: string;
  tech: string[];
  problem: string;
  impact: string;
  solution: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "pass-sim-automation",
    cat: "Enterprise Automation",
    title: "PASS & SIM User Management Automation",
    tagline: "End-to-end automated store user provisioning across dual Oracle databases (CO & BO).",
    tech: ["Python", "FastAPI", "Oracle SQL", "cx_Oracle", "Pydantic", "React"],
    problem: "Store managers had to wait 2-3 hours for manual user provisioning. Support engineers manually queried Central Office (CO) DB, looked up dynamic Back Office (BO) IPs, and ran manual insert scripts.",
    impact: "Reduced user provisioning time from 2-3 hours to under 30 seconds; 98% manual effort eliminated while sustaining 99.8% SLA.",
    solution: [
      "Engineered full-stack automation via FastAPI REST endpoints and React L1 bot interface.",
      "Implemented 8-step validation pipeline: Null check, Requestor Authorization (Manager check), and daily HCM file validation.",
      "Dynamic Store IP lookup from Central Office DB (CO_MCH_DTLS table) to dynamically connect to Store Back Office (BO) DB.",
      "Prevented concurrency locks using 'SELECT FOR UPDATE NOWAIT' and enforced bind variables to eliminate SQL injection risks.",
      "Approval routing system with pos_workflow.py logging into txn_request, txn_workflow, and txn_user_creation."
    ]
  },
  {
    id: "coupon-workflow",
    cat: "Enterprise Workflow",
    title: "PASS Pre-Issued Coupon & Approval Workflow",
    tagline: "5-table state machine automating retail coupon requests, threshold alerts & pilot testing.",
    tech: ["Oracle PL/SQL", "FastAPI", "State Machine", "RBAC", "Audit Logging"],
    problem: "Coupon requests for promotional discounts were handled over unstandardized email chains without threshold checks or verifiable pilot testing before store rollout.",
    impact: "Zero unauthorized discounts, complete territory-level audit trail, demoed successfully to TCS & LMG leadership.",
    solution: [
      "Engineered a dedicated 5-table architecture in Oracle: User Access, Manager Details, Request Details, Workflow Table, and Manager Dashboard.",
      "The Workflow Table tracks states: SUBMITTED → PENDING APPROVAL → APPROVED → PILOT TEST PENDING → PILOT TEST DONE → COMPLETED / REJECTED.",
      "High-discount threshold logic triggers instant notifications to Area & Finance managers when limits are exceeded.",
      "Pilot Testing Gate: Approved coupons unlock for requester-led pilot testing at store level before territory-wide release."
    ]
  },
  {
    id: "infra-ai-diagnostics",
    cat: "AI & RAG",
    title: "Store Wi-Fi & Infra AI Diagnostic System",
    tagline: "Autonomous L1 network incident diagnosis & similar ticket retrieval via Qdrant Vector DB.",
    tech: ["Python", "FastAPI", "SSE Streaming", "Qdrant Vector DB", "GPT LLM", "Aruba Cloud APIs", "SolarWinds"],
    problem: "Store Wi-Fi and network incident diagnosis across WAN, LAN, and Access Points (APs) took 30 to 45 minutes per ticket, stalling retail handheld scanners and POS devices.",
    impact: "Cut L1 network diagnosis time from 45 minutes to under 60 seconds; continuous learning loop with every resolved ticket.",
    solution: [
      "Developed automated 3-tier diagnostic pipeline: WAN (SolarWinds/SD-WAN), LAN (Switch/port status), and Wi-Fi (Aruba AP status).",
      "Implemented Server-Sent Events (SSE) in FastAPI to stream diagnostic telemetry to the dashboard in real time.",
      "Integrated Qdrant Vector DB: Automatically embeds resolved tickets and retrieves top-4 semantically similar historical incidents with verified steps.",
      "Implemented input guardrails & prompt injection sanitization to secure model operations."
    ]
  },
  {
    id: "ai-assistant-pratheepa",
    cat: "Personal AI",
    title: "Interactive AI Chatbot & Real-Time Sync Hub",
    tagline: "Multi-user web platform with Groq Llama-3.1 API, Firebase Realtime DB, and AI feedback learning.",
    tech: ["JavaScript", "Groq API (Llama-3.1)", "Firebase Realtime DB", "Telegram Bot API", "Canvas API", "GitHub Pages"],
    problem: "Built an independent real-world application to master modern AI API integration, real-time cross-device state sync, and prompt engineering without relying on tutorials.",
    impact: "Live production deployment on GitHub Pages; proved ability to ship full-stack AI applications outside work hours.",
    solution: [
      "Engineered two-user role architecture (User mode & Viewer mode) syncing real-time state across devices via Firebase.",
      "Integrated Groq API running Llama-3.1-8b-instant with custom personality system prompt, session memory caching, and temperature tuning.",
      "Engineered AI feedback learning loop: Stores liked/disliked responses in Firebase to dynamically inject few-shot examples into future prompt context.",
      "Integrated Telegram Bot Webhook API for automated urgent alerts based on user mood logs."
    ]
  },
  {
    id: "oracle-perf-tuning",
    cat: "Enterprise Automation",
    title: "Enterprise Retail SQL & PL/SQL Performance Tuning",
    tagline: "Execution plan analysis, index optimization, and batch job stabilization for high-volume retail apps.",
    tech: ["Oracle SQL", "PL/SQL", "Explain Plan", "Toad", "OEM", "DBMS_STATS", "OBIEE"],
    problem: "High-volume retail tables in SIM, Sahla, and RFID systems experienced severe execution slowdowns during batch jobs and store closing cycles.",
    impact: "60% data processing performance improvement; sustained 99.8% SLA compliance across high-volume retail systems.",
    solution: [
      "Analyzed execution plans, eliminating costly full-table scans through composite indexing and sargable query rewrites.",
      "Built robust PL/SQL batch procedures using explicit cursors, bulk collect, and granular exception logging.",
      "Tuned critical queries and automated scheduled jobs in Oracle Enterprise Manager (OEM)."
    ]
  }
];

export const ROADMAP = [
  { name: "Tokens & Tokenization", status: "Mastered", desc: "Subword tokens, Byte-Pair Encoding, Token IDs, Context cost calculation." },
  { name: "Context Window & Limits", status: "Mastered", desc: "Input vs output token allocation, Lost-in-the-Middle mitigation, sliding window context." },
  { name: "Temperature & Top-p (Nucleus)", status: "Mastered", desc: "Logit scaling via Softmax, probability flattening vs sharpening, dynamic cumulative sampling." },
  { name: "Hallucination & Grounding", status: "Mastered", desc: "Retrieval vs generation failure, claim-level evaluation, deterministic backend guardrails." },
  { name: "Prompt Engineering", status: "Mastered", desc: "Role, Task, Context, Constraints, Few-shot examples, JSON schema enforcement, Prompt injection defense." },
  { name: "Embeddings & Vector Math", status: "Mastered", desc: "Dense 1536-dim vectors, Cosine similarity vs Euclidean distance, bi-encoder representation." },
  { name: "Vector Databases & HNSW", status: "Mastered", desc: "Hierarchical Navigable Small World, ANN graph search, Qdrant / ChromaDB, metadata filtering." },
  { name: "Semantic & Hybrid Search", status: "Mastered", desc: "Dense semantic matching + Sparse BM25 lexical search combined via Reciprocal Rank Fusion (RRF)." },
  { name: "RAG & Two-Stage Retrieval", status: "In Progress", desc: "Recursive chunking with 15% overlap, Cross-Encoder reranking, Grounded context injection." },
  { name: "AI Agents & Tool Calling", status: "Next", desc: "Autonomous loop: Plan → Tool Execution → Observation → Verification → Final Response." }
];

export const SKILLS = [
  { group: "AI & Automation", items: "LLM Integration, RAG Pipelines, Vector DBs (Qdrant, ChromaDB), Prompt Engineering, Guardrails, HNSW Indexing." },
  { group: "Backend & APIs", items: "Python, FastAPI, Flask, REST APIs, Server-Sent Events (SSE), Pydantic, Java, Spring Boot." },
  { group: "Databases", items: "Oracle SQL, PL/SQL (Stored Procedures, Packages, Triggers), MySQL, PostgreSQL." },
  { group: "Performance Tuning", items: "Explain Plan Analysis, Indexing, Performance Tuning, Cursors, Bulk Collect, OEM." },
  { group: "Tools & Cloud", items: "Oracle Enterprise Manager (OEM), Toad, SQL Developer, OBIEE, Git, Azure DevOps." },
  { group: "Support & Operations", items: "Root Cause Analysis (RCA), L2/L3 Incident Management, ITIL Foundation, SLA Compliance." }
];