export const JOIN_DATE = new Date(2017, 5, 1); // June 2017 (TCS)

export const ROLES = [
  "Oracle WMS & Supply Chain Architect",
  "Enterprise PL/SQL & Oracle Forms 12c Specialist",
  "TCS Retail Tech Lead (13 Warehouses UAE & KSA)",
  "Autonomous Retail AI & Vector RAG Builder",
  "RMS, RIM & RESA Integration Specialist",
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
    id: "orwms-13-dc-architecture",
    cat: "Warehouse & Supply Chain",
    title: "13-Warehouse Oracle WMS Enterprise Supply Chain Hub",
    tagline:
      "Mission-critical supply chain architecture across 13 major distribution centers in UAE & Middle East.",
    tech: ["Oracle WMS (ORWMS)", "PL/SQL", "Oracle Forms 12c", "RF Gun Scanning", "ServiceNow", "Toad"],
    problem:
      "High-velocity retail operations across 13 regional distribution centers suffered receiving-to-shipping inventory mismatches, RF gun disconnects, and putaway delays during peak festive surges.",
    impact:
      "Maintained 99%+ inventory accuracy, resolved 95% of client tickets within 24 hours, and sustained zero downtime during peak Middle East festive shopping seasons.",
    solution: [
      "Engineered end-to-end WMS workflows from dock receiving, pallet putaway, wave allocation, pick-and-pack, to cross-dock shipping.",
      "Customized Oracle Forms 12c to adapt to multi-territory tax, customs, and e-commerce shipping requirements.",
      "Developed robust PL/SQL packages with row-level locks and explicit exception logging to eliminate concurrency deadlocks.",
      "Created 40 detailed Architecture & Operational SOPs to standardize ticket resolution and warehouse onboarding.",
    ],
  },
  {
    id: "infra-ai-diagnostics-rag",
    cat: "AI & RAG Innovation",
    title: "Retail WMS Incident Diagnostic & Vector RAG Assistant",
    tagline:
      "Autonomous L1 network & warehouse incident diagnosis via Qdrant Vector DB with SSE streaming telemetry.",
    tech: ["Python", "FastAPI", "Server-Sent Events (SSE)", "Qdrant Vector DB", "Llama-3.1", "HNSW Indexing"],
    problem:
      "Warehouse RF scanner disconnects and AP network incident diagnosis manually took 30 to 45 minutes per ticket, stalling retail handheld scanners and dock workers.",
    impact:
      "Cut L1 network diagnosis from 45 minutes to under 60 seconds; retrieves top-4 semantically similar historical incidents with verified fix steps.",
    solution: [
      "Engineered an automated 3-tier diagnostic pipeline: WAN router checks, LAN switch status, and Wi-Fi Aruba Cloud Access Point metrics.",
      "Implemented Server-Sent Events (SSE) in FastAPI to stream real-time diagnostic telemetry to the interface.",
      "Integrated Qdrant Vector DB: Automatically embeds resolved warehouse tickets and historical SOPs to deliver grounded context with citations.",
      "Built deterministic guardrails to ensure probabilistic LLM suggestions never alter production inventory tables unverified.",
    ],
  },
  {
    id: "pass-sim-automation",
    cat: "Enterprise Automation",
    title: "PASS & SIM User Management Automation",
    tagline:
      "End-to-end automated store user provisioning across dual Oracle databases (CO & BO).",
    tech: ["Python", "FastAPI", "Oracle SQL", "cx_Oracle", "Pydantic", "React"],
    problem:
      "Store managers had to wait 2-3 hours for manual user provisioning. Support engineers manually queried Central Office (CO) DB, looked up dynamic Back Office (BO) IPs, and ran manual insert scripts.",
    impact:
      "Reduced user provisioning time from 2-3 hours to under 30 seconds; 98% manual effort eliminated while sustaining 99.8% SLA.",
    solution: [
      "Engineered full-stack automation via FastAPI REST endpoints and a React L1 bot interface.",
      "Implemented 8-step validation pipeline: null check, requestor authorization, and daily HCM file validation.",
      "Dynamic Store IP lookup from Central Office DB (CO_MCH_DTLS table) to dynamically connect to Store Back Office (BO) DB.",
      "Prevented concurrency locks using 'SELECT FOR UPDATE NOWAIT' and enforced bind variables to eliminate SQL injection risks.",
      "Approval routing system with pos_workflow.py logging into txn_request, txn_workflow, and txn_user_creation.",
    ],
  },
  {
    id: "oracle-perf-tuning",
    cat: "Enterprise Automation",
    title: "Enterprise Retail SQL & PL/SQL Performance Tuning",
    tagline:
      "Execution plan analysis, index optimization, and batch job stabilization for high-volume retail apps.",
    tech: ["Oracle SQL", "PL/SQL", "Explain Plan", "Toad", "OEM", "DBMS_STATS"],
    problem:
      "High-volume retail tables in SIM, Sahla, and RFID systems experienced severe execution slowdowns during batch jobs and store closing cycles.",
    impact:
      "60% data processing performance improvement; sustained 99.8% SLA compliance across high-volume retail systems.",
    solution: [
      "Analyzed execution plans, eliminating costly full-table scans through composite indexing and sargable query rewrites.",
      "Built robust PL/SQL batch procedures using explicit cursors, bulk collect, and granular exception logging.",
      "Tuned critical queries and automated scheduled jobs in Oracle Enterprise Manager (OEM).",
    ],
  },
  {
    id: "ai-assistant-sync-hub",
    cat: "Personal AI & Real-Time Sync",
    title: "Interactive AI Assistant & Cross-Device Real-Time Sync Hub",
    tagline:
      "Multi-user web platform with Groq Llama-3.1 API, Firebase Realtime DB, and AI feedback learning loop.",
    tech: ["JavaScript", "Groq API (Llama-3.1)", "Firebase Realtime DB", "Telegram Bot API", "Canvas API"],
    problem:
      "Explored real-world LLM integration outside enterprise boundaries: handling real-time cross-device state synchronization, low-latency inferencing, and dynamic prompt conditioning.",
    impact:
      "Live deployment demonstrating full-stack AI engineering, streaming prompt inference, and few-shot dynamic adaptation.",
    solution: [
      "Engineered two-user role architecture (User mode & Viewer mode) syncing real-time state across mobile and desktop via Firebase.",
      "Integrated Groq API running Llama-3.1-8b-instant with session memory caching and expressive persona temperature tuning.",
      "Built an AI feedback learning loop: Stores liked/disliked responses in Firebase to dynamically inject few-shot examples into future prompt context.",
      "Integrated Telegram Bot Webhook API for automated priority alerts based on user activity logs.",
    ],
  },
  {
    id: "rms-rim-resa-sync",
    cat: "Retail Merchandising",
    title: "RMS, RIM & RESA Multi-Tier Synchronization Pipeline",
    tagline:
      "Master data governance bridging Merchandising (RMS), Inventory (RIM), and Sales Audit (RESA).",
    tech: ["Oracle RMS", "Oracle RIM", "Oracle RESA", "PL/SQL Packages", "Data Reconciliation", "Interfaces"],
    problem:
      "Discrepancies between sales transaction audits in RESA, warehouse stock records in WMS, and item master definitions in RMS caused price discrepancies and stockouts.",
    impact:
      "Deployed 50 verified Change Requests (CRs) in 1 year with 0 rollback incidents, establishing real-time synchronization between sales, inventory, and warehouse tiers.",
    solution: [
      "Engineered bidirectional data reconciliation packages in PL/SQL validating transaction records between RESA, RIM, and WMS.",
      "Created custom Oracle Forms interfaces for finance and inventory controllers to view and correct sales audit variances before ledger posting.",
      "Wrote bulk-processing routines using BULK COLLECT and FORALL to accelerate multi-million-row sales audits.",
    ],
  },
];

export const ROADMAP = [
  { name: "Oracle WMS Architecture (ORWMS)", status: "Mastered", desc: "Receiving, putaway rules, wave picking, cycle counts, cross-docking, and RF gun integration." },
  { name: "RMS, RIM & RESA Integration", status: "Mastered", desc: "Merchandising item masters, sales audits, inventory management, and store replenishment." },
  { name: "Oracle Forms 12c & PL/SQL", status: "Mastered", desc: "Custom Forms development, packages, stored procedures, triggers, cursors, and SQL performance tuning." },
  { name: "High-Volume Retail SLA & RCA", status: "Mastered", desc: "95% 24h festive SLA compliance, root-cause analysis (RCA), and 40 architectural SOPs." },
  { name: "Team Leadership & Mentoring", status: "Mastered", desc: "Led a team of 13 engineers, slashing resolution times by 40% in 6 months." },
  { name: "Tokenization & Context Windows", status: "Mastered", desc: "BPE subword tokens, token IDs, lost-in-the-middle context mitigation." },
  { name: "Vector Math & Dense Embeddings", status: "Mastered", desc: "1536-dim embeddings, cosine similarity vs Euclidean distance, bi-encoder scoring." },
  { name: "Vector Databases & HNSW (Qdrant)", status: "In Progress", desc: "Hierarchical Navigable Small World graphs, ANN similarity search, metadata filters." },
  { name: "RAG & Grounded SOP Retrieval", status: "In Progress", desc: "Recursive text chunking, cross-encoder reranking, anti-hallucination guardrails." },
  { name: "Autonomous Multi-Agent Systems", status: "Next", desc: "Reasoning loop: Plan → Tool Execution → Verification → Deterministic Safe Output." },
];

export const SKILLS = [
  { group: "Retail & Supply Chain", items: "Oracle WMS (ORWMS), RMS, RIM, RESA, RF Gun Scanning, Multi-Warehouse Distribution (13 DCs), Wave Planning, Cycle Counting." },
  { group: "Database & Backend", items: "Oracle Database 11g/12c/19c, PL/SQL (Packages, Stored Procedures, Triggers, Views), SQL, Java basics, Dynamic Query Tuning." },
  { group: "Tools & Forms Development", items: "Oracle Forms Developer 12c, Toad, Oracle SQL Developer, ServiceNow, ManageEngine, OEM, Git." },
  { group: "Operational Leadership", items: "Led 13-member support team, 40% faster resolution, 40 Architecture SOPs, Root Cause Analysis (RCA), ITIL." },
  { group: "AI & Modern Stack", items: "LLM Prompt Engineering, RAG Pipelines, Vector DBs (Qdrant), Python, FastAPI, Semantic Search, Guardrails." },
  { group: "Languages", items: "Tamil (Native), English (Proficient), Hindi (Intermediate)." },
];