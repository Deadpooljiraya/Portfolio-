"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Database, Loader2, Search } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

type Rule = {
  id: string;
  chip: string;
  sample: string;
  category: string;
  target: string;
  steps: string[];
  conf: number;
  keywords: string[];
};

type SimResult = { rule: Rule; matched: string[] };
type SqlKey = "sarg" | "index" | "bind";

/* -------------------------------------------------------------------------
   TICKET RULES
   To add a new ticket type, copy one object and edit it.
   keywords: lowercase, no punctuation. Multi-word phrases score higher.
------------------------------------------------------------------------- */
const RULES: Rule[] = [
  // ---------- Existing ----------
  {
    id: "pass-user",
    chip: "PASS user account locked",
    sample: "Store 042 cashier user account locked in PASS database",
    category: "PASS User Lifecycle & Provisioning",
    target: "CO_DB (CO_MCH_DTLS) → Store BO_DB (PA_EM)",
    steps: [
      "validate_requestor() and authorization check",
      "Verify daily HCM file",
      "Connect to Store BO DB via dynamic IP",
      "Create / unlock user and log the transaction",
    ],
    conf: 98,
    keywords: ["pass database", "pass user", "cashier", "user account", "account locked", "locked", "unlock", "provision"],
  },
  {
    id: "pre-issued-coupon",
    chip: "Pre-issued coupon request",
    sample: "Pre-issued coupon request for 35% promotional discount",
    category: "PASS Promotional Coupon Creation",
    target: "Workflow Table (SUBMITTED) → Manager Details Table",
    steps: [
      "Check discount threshold",
      "Route to Area Manager dashboard",
      "Trigger pilot test after approval",
    ],
    conf: 95,
    keywords: ["pre issued", "preissued", "coupon request", "promotional", "promo"],
  },
  {
    id: "store-infra",
    chip: "Scanner / Wi-Fi issue",
    sample: "Honeywell scanner in Store 019 beeping but not reading barcode",
    category: "Store Infra & Wi-Fi Access Point Diagnostic",
    target: "Qdrant Vector DB (Historical Incident Retrieval)",
    steps: [
      "Run 3-layer diagnostic: WAN → LAN → Aruba Cloud APs",
      "Fetch top-4 similar past incidents",
      "Return verified resolution steps",
    ],
    conf: 93,
    keywords: ["wifi", "wi fi", "scanner", "network", "access point", "honeywell", "barcode"],
  },
  {
    id: "sql-perf",
    chip: "SIM batch query timeout",
    sample: "SIM nightly batch query timeout on full table scan",
    category: "Oracle SQL Performance Issue",
    target: "Oracle OEM / Execution Plan Cache",
    steps: [
      "Inspect execution plan for full table scans",
      "Check wait events",
      "Apply composite index / sargable rewrite",
    ],
    conf: 91,
    keywords: ["batch", "timeout", "slow", "query", "full table scan", "performance"],
  },

  // ---------- New ----------
  {
    id: "rws-duplicate-carton",
    chip: "RWS Duplicate Carton",
    sample: "RWS duplicate carton scanned for the same shipment",
    category: "RWS Duplicate Carton",
    target: "RWS DB → Carton records",
    steps: [
      "Identify duplicate carton ID",
      "Validate carton status and shipment link",
      "Remove / correct duplicate record",
      "Confirm with store and close ticket",
    ],
    conf: 94,
    keywords: ["rws", "duplicate carton", "carton", "duplicate"],
  },
  {
    id: "soh-mismatch",
    chip: "RMS / SIM SOH mismatch",
    sample: "RMS and SIM SOH mismatch for item in store",
    category: "RMS / SIM SOH Mismatch",
    target: "RMS DB ↔ SIM DB (Stock on Hand)",
    steps: [
      "Compare SOH between RMS and SIM for the item",
      "Check pending transactions and interface status",
      "Correct / re-sync the stock record",
      "Verify both systems match and close",
    ],
    conf: 95,
    keywords: ["soh", "stock on hand", "mismatch", "sim soh", "rms"],
  },
  {
    id: "pos-dept-promo",
    chip: "POS - Department Promotion Activation",
    sample: "POS department promotion activation request for stores",
    category: "POS - Department Promotion Activation",
    target: "POS Promotion Tables (Department level)",
    steps: [
      "Validate promotion details and date range",
      "Activate department promotion for requested stores",
      "Verify promotion reflects in POS",
    ],
    conf: 94,
    keywords: ["department promotion", "dept promotion", "department promo", "promotion activation"],
  },
  {
    id: "pos-coupon-activation",
    chip: "POS - Discount Coupon Activation",
    sample: "POS discount coupon activation request",
    category: "POS - Discount Coupon Activation",
    target: "POS Coupon Master Tables",
    steps: [
      "Validate coupon code, validity and approval",
      "Activate coupon for the requested stores",
      "Confirm with a POS test transaction",
    ],
    conf: 95,
    keywords: ["discount coupon activation", "coupon activation", "activate coupon", "activate discount coupon"],
  },
  {
    id: "bi-new-user",
    chip: "BI - New user creation",
    sample: "BI new user creation request for OBIEE reports",
    category: "BI - New User Creation",
    target: "BI / OBIEE Security (User & Role Mapping)",
    steps: [
      "Validate requestor and manager approval",
      "Create BI user and map required roles",
      "Share access details and confirm login",
    ],
    conf: 96,
    keywords: ["bi new user", "bi user", "bi access", "obiee", "new user creation"],
  },
  {
    id: "coupon-not-working",
    chip: "Discount coupon not working in POS",
    sample: "Discount coupon not working in POS at billing",
    category: "POS - Discount Coupon Not Working",
    target: "POS Coupon Config + Store BO_DB",
    steps: [
      "Check coupon status, validity and store mapping",
      "Check POS sync / last data download for the store",
      "Fix config or re-push coupon data",
      "Retest on POS and close",
    ],
    conf: 93,
    keywords: ["coupon not working", "not working in pos", "coupon not applying", "discount not applying", "coupon not accepted", "coupon error"],
  },
  {
    id: "online-credit-note",
    chip: "POS - Online Credit Note Issue",
    sample: "POS online credit note issue, credit note not generated",
    category: "POS - Online Credit Note Issue",
    target: "POS Transaction DB → Online Credit Note Tables",
    steps: [
      "Locate the return / credit note transaction",
      "Check posting and online sync status",
      "Correct the failed record or re-trigger the process",
      "Confirm credit note is available and close",
    ],
    conf: 94,
    keywords: ["online credit note", "credit note issue", "credit note"],
  },
  {
    id: "er-user-access",
    chip: "ER - User Access Issue",
    sample: "ER user access issue, unable to login",
    category: "ER - User Access Issue",
    target: "ER Application Security (User & Role Mapping)",
    steps: [
      "Verify user ID and current role mapping",
      "Check account status (locked / inactive)",
      "Grant or fix access as approved",
      "Ask user to confirm login",
    ],
    conf: 94,
    keywords: ["er user access", "er user", "er access", "access issue"],
  },
  {
    id: "pos-biometric",
    chip: "POS Biometric Enroll Access",
    sample: "POS biometric enroll access needed for new cashier",
    category: "POS - Biometric Enroll Access",
    target: "POS Biometric Enrollment Access Tables",
    steps: [
      "Validate requestor and store manager approval",
      "Grant biometric enrollment access",
      "Confirm the user can enroll on POS",
    ],
    conf: 95,
    keywords: ["biometric", "fingerprint", "enroll", "enrol"],
  },
  {
    id: "s2p2p-doa",
    chip: "S2P2P - DOA update request",
    sample: "S2P2P DOA update request for approver change",
    category: "S2P2P - DOA Update Request",
    target: "S2P2P Approval Matrix (DOA Tables)",
    steps: [
      "Validate request and approval from the business owner",
      "Update DOA / approval limits in S2P2P",
      "Verify the new approver flow and close",
    ],
    conf: 92,
    keywords: ["s2p2p", "s2p", "doa", "delegation of authority", "approval limit"],
  },
  {
    id: "rdp-access",
    chip: "RDP access",
    sample: "RDP access required for the server",
    category: "RDP Access Request",
    target: "Server Access / AD Group Management",
    steps: [
      "Validate requestor, server and approval",
      "Add user to the required RDP / AD group",
      "Confirm remote connection works",
    ],
    conf: 96,
    keywords: ["rdp", "remote desktop", "remote access"],
  },
  {
    id: "deactivate-user",
    chip: "Deactivate User",
    sample: "Deactivate user, employee has left the company",
    category: "User Deactivation",
    target: "Application User Tables (Status / Role Mapping)",
    steps: [
      "Validate request (HR / manager confirmation)",
      "Deactivate user and remove active roles",
      "Log the change and confirm closure",
    ],
    conf: 96,
    keywords: ["deactivate", "deactivation", "disable user", "inactive user", "remove access", "terminate user"],
  },
  {
    id: "reset-password",
    chip: "User Reset Password",
    sample: "User reset password request, forgot password",
    category: "User Password Reset",
    target: "Application User Tables (Credentials)",
    steps: [
      "Verify user identity and account status",
      "Reset password and force change at next login",
      "Share the temporary password securely",
    ],
    conf: 97,
    keywords: ["reset password", "password reset", "forgot password", "password"],
  },
  {
    id: "sahla-efulfill",
    chip: "Message not flown from Sahla eFulfill",
    sample: "Message not flown from Sahla Efulfill",
    category: "Sahla eFulfill - Message Not Flown",
    target: "Sahla Interface / Message Queue → eFulfill",
    steps: [
      "Check the message status in the interface table",
      "Identify the failure (error / stuck / not triggered)",
      "Fix the cause and re-trigger the message",
      "Confirm the message reached eFulfill and close",
    ],
    conf: 94,
    keywords: ["sahla", "efulfill", "e fulfill", "message not flown", "not flown", "message not received"],
  },
];

const FALLBACK: Rule = {
  id: "fallback",
  chip: "General",
  sample: "",
  category: "General L2 Escalation",
  target: "CO_DB",
  steps: ["Route to human support engineer with captured system logs"],
  conf: 74,
  keywords: [],
};

const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9%]+/g, " ").trim();

function classify(input: string): SimResult | null {
  const text = normalize(input);
  if (!text) return null;
  const padded = ` ${text}`;

  let best: SimResult | null = null;
  let bestScore = 0;

  for (const rule of RULES) {
    let score = 0;
    const matched: string[] = [];
    for (const kw of rule.keywords) {
      if (padded.includes(` ${kw}`)) {
        score += kw.split(" ").length;
        matched.push(kw);
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = { rule, matched };
    }
  }

  return best ?? { rule: FALLBACK, matched: [] };
}

const SQL_OPTIONS: { key: SqlKey; title: string; desc: string }[] = [
  { key: "sarg", title: "Make Date Filter Sargable", desc: "Remove TRUNC() wrapping to unlock index range scans." },
  { key: "index", title: "Add Composite Index (store_id, txn_date)", desc: "Eliminates full table scans across high-volume transactions." },
  { key: "bind", title: "Use Oracle Bind Variables (:b_store_id)", desc: "Reduces hard parsing overhead in the shared pool." },
];

export default function InteractiveLab() {
  const [simQuery, setSimQuery] = useState("");
  const [simResult, setSimResult] = useState<SimResult | null>(null);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [sqlState, setSqlState] = useState<Record<SqlKey, boolean>>({
    sarg: false,
    index: false,
    bind: false,
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const runClassifier = (text: string) => {
    if (!text.trim()) return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setLoading(true);
    setSimResult(null);
    timerRef.current = setTimeout(() => {
      setSimResult(classify(text));
      setLoading(false);
    }, 450);
  };

  const cost = useMemo(() => {
    let c = 100;
    if (sqlState.sarg) c -= 25;
    if (sqlState.bind) c -= 15;
    if (sqlState.index) c -= sqlState.sarg ? 40 : 5;
    return c;
  }, [sqlState]);

  const accessPath =
    sqlState.index && sqlState.sarg
      ? "INDEX RANGE SCAN (idx_stock_store_date)"
      : sqlState.index
      ? "FULL SCAN (TRUNC prevents index use)"
      : "TABLE ACCESS FULL";

  const gain = 100 - cost;

  const dateFilter = sqlState.sarg
    ? "t.txn_date >= TRUNC(SYSDATE)\n   AND t.txn_date <  TRUNC(SYSDATE) + 1"
    : "TRUNC(t.txn_date) = TRUNC(SYSDATE)";

  const sqlText = `SELECT t.item_id, t.store_id, t.qty, t.txn_date
  FROM stock_txn t
 WHERE ${dateFilter}
   AND t.store_id = ${sqlState.bind ? ":b_store_id" : "101"};`;

  return (
    <section id="lab" className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
          CHAPTER 02 // NEURAL SIMULATION
        </span>
        <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          Interactive Diagnostic & Optimization Lab
        </h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* ---------------- Simulator 1 ---------------- */}
        <GlassCard containerClassName="rounded-3xl" className="space-y-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
              <Bot className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-bold text-white">L1 Ticket Intent Classifier & DB Router</h3>
              <p className="text-[11px] text-gray-400">Simulates automated routing to specific DB targets.</p>
            </div>
            <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10px] text-cyan-300">
              {RULES.length} ticket types
            </span>
          </div>

          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
              Click a ticket type to simulate:
            </div>
            <div className="flex max-h-44 flex-wrap gap-2 overflow-y-auto pr-1">
              {RULES.map((r) => {
                const active = simResult?.rule.id === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      setSimQuery(r.sample);
                      runClassifier(r.sample);
                    }}
                    className={`rounded-xl border px-3 py-1.5 text-left text-xs transition ${
                      active
                        ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                        : "border-white/10 bg-white/[0.03] text-cyan-300 hover:bg-white/[0.08]"
                    }`}
                  >
                    {r.chip}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2">
            <input
              value={simQuery}
              onChange={(e) => setSimQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runClassifier(simQuery)}
              placeholder="Describe any support ticket..."
              className="flex-1 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs text-white focus:border-cyan-400 focus:outline-none"
            />
            <button
              onClick={() => runClassifier(simQuery)}
              className="shrink-0 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-xs font-extrabold text-black transition hover:opacity-95"
            >
              Classify & Route
            </button>
          </div>

          <AnimatePresence mode="wait">
            {loading && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 rounded-2xl border border-white/5 bg-black/40 p-5 font-mono text-xs text-cyan-300"
              >
                <Loader2 className="h-4 w-4 animate-spin" />
                Analyzing ticket and selecting route...
              </motion.div>
            )}

            {!loading && !simResult && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/10 bg-black/20 p-8 text-center"
              >
                <Search className="h-6 w-6 text-neutral-600" />
                <p className="text-xs text-gray-400">Awaiting ticket</p>
                <p className="text-[11px] text-gray-500">
                  Pick a ticket type above or type your own description.
                </p>
              </motion.div>
            )}

            {!loading && simResult && (
              <motion.div
                key={simResult.rule.id + simResult.matched.join()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-4 rounded-2xl border border-cyan-500/30 bg-black/50 p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-gray-400">Classified Intent:</span>
                    <span className="rounded-lg border border-cyan-800 bg-cyan-950 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                      {simResult.rule.category}
                    </span>
                  </div>
                  <div className="font-mono text-xs text-emerald-400">
                    Confidence: {simResult.rule.conf}%
                  </div>
                </div>

                <div>
                  <div className="mb-1 font-mono text-xs font-semibold text-gray-400">Target Route:</div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3 font-mono text-xs text-cyan-200">
                    {simResult.rule.target}
                  </div>
                </div>

                <div>
                  <div className="mb-2 font-mono text-xs font-semibold text-gray-400">
                    Pipeline Execution:
                  </div>
                  <ol className="space-y-2">
                    {simResult.rule.steps.map((step, i) => (
                      <motion.li
                        key={step}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 * i }}
                        className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 text-xs text-gray-200"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/15 font-mono text-[10px] font-bold text-cyan-300">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </motion.li>
                    ))}
                  </ol>
                </div>

                {simResult.matched.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 border-t border-white/5 pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-gray-500">
                      Matched signals:
                    </span>
                    {simResult.matched.map((m) => (
                      <span
                        key={m}
                        className="rounded-md border border-emerald-800/50 bg-emerald-950/50 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>

        {/* ---------------- Simulator 2 ---------------- */}
        <GlassCard containerClassName="rounded-3xl" className="space-y-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-400">
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Oracle Query Optimization Simulator</h3>
              <p className="text-[11px] text-gray-400">Toggle execution decisions and observe plan costs.</p>
            </div>
          </div>

          {SQL_OPTIONS.map((item) => (
            <div
              key={item.key}
              onClick={() => setSqlState((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
              className={`flex cursor-pointer items-center justify-between rounded-2xl border p-3.5 transition ${
                sqlState[item.key]
                  ? "border-cyan-500/50 bg-cyan-950/20"
                  : "border-white/10 bg-black/30"
              }`}
            >
              <div>
                <div className="text-xs font-bold text-white">{item.title}</div>
                <div className="text-[11px] text-gray-400">{item.desc}</div>
              </div>
              <input
                type="checkbox"
                readOnly
                checked={sqlState[item.key]}
                className="pointer-events-none h-4 w-4 accent-cyan-400"
              />
            </div>
          ))}

          <div className="rounded-2xl border border-white/5 bg-black/50 p-4">
            <div className="mb-1 font-mono text-[10px] uppercase tracking-widest text-gray-500">
              Live Dynamic Query (query.sql):
            </div>
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-cyan-200">
              {sqlText}
            </pre>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/5 bg-black/50 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-gray-400">Access Path:</span>
              <span className="font-mono font-bold text-cyan-300">{accessPath}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-gray-400">Relative Plan Cost:</span>
              <span className="font-mono text-sm font-bold text-emerald-400">{cost} / 100</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all duration-300"
                style={{ width: `${gain}%` }}
              />
            </div>
            <div className="text-right text-[11px] text-gray-400">
              Performance Gain: <strong className="text-emerald-400">{gain}%</strong>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}