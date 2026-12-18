"use client";

import { useMemo, useState } from "react";
import { Bot, Database } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

type SimResult = { cat: string; target: string; action: string; conf: number };
type SqlKey = "sarg" | "index" | "bind";

const CHIPS = [
  "Store 101 stock mismatch during cycle count",
  "RMS item price not reflecting in POS",
  "WMS putaway task stuck in queue",
  "RESA stock take variance above threshold",
];

const SQL_OPTIONS: { key: SqlKey; title: string; desc: string }[] = [
  { key: "sarg", title: "Make Date Filter Sargable", desc: "Remove TRUNC() wrapping to unlock index range scans." },
  { key: "index", title: "Add Composite Index (store_id, txn_date)", desc: "Eliminates full table scans across high-volume transactions." },
  { key: "bind", title: "Use Oracle Bind Variables (:b_store_id)", desc: "Reduces hard parsing overhead in the shared pool." },
];

function classify(input: string): SimResult | null {
  const q = input.toLowerCase().trim();
  if (!q) return null;

  if (q.includes("wms") || q.includes("putaway") || q.includes("picking") || q.includes("queue")) {
    return {
      cat: "Oracle WMS Operational Issue",
      target: "WMS DB → Inventory Tables",
      action: "Check pending tasks / locks → Validate location setup → Retry or reallocate task.",
      conf: 96,
    };
  }
  if (q.includes("rms") || q.includes("price") || q.includes("item master") || q.includes("pos")) {
    return {
      cat: "RMS / Item Master Data Issue",
      target: "RMS Master Tables → Interface Queue",
      action: "Validate item/price record → Re-run interface → Reconcile downstream propagation.",
      conf: 94,
    };
  }
  if (q.includes("resa") || q.includes("stock take") || q.includes("variance") || q.includes("cycle count")) {
    return {
      cat: "RESA Stock Take / Variance Issue",
      target: "RESA Stock Take Tables",
      action: "Compare physical vs system count → Identify variance root cause → Post adjustment or recount.",
      conf: 93,
    };
  }
  if (q.includes("slow") || q.includes("query") || q.includes("batch")) {
    return {
      cat: "Oracle SQL Performance Issue",
      target: "Oracle OEM / Execution Plan Cache",
      action: "Inspect execution plan for full scans → Check wait events → Apply composite indexing.",
      conf: 91,
    };
  }
  return {
    cat: "General L2 Escalation",
    target: "Support Team",
    action: "Capture logs and route to domain SME for further analysis.",
    conf: 74,
  };
}

export default function InteractiveLab() {
  const [simQuery, setSimQuery] = useState("");
  const [simResult, setSimResult] = useState<SimResult | null>(null);
  const [sqlState, setSqlState] = useState<Record<SqlKey, boolean>>({
    sarg: false,
    index: false,
    bind: false,
  });

  const runClassifier = (text: string) => setSimResult(classify(text));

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
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
          CHAPTER 02 // NEURAL SIMULATION
        </span>
        <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
          Interactive Diagnostic & Optimization Lab
        </h2>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <GlassCard containerClassName="rounded-3xl" className="space-y-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-violet-400">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Retail Incident Classifier & Router</h3>
              <p className="text-[11px] text-gray-400">Simulates routing to WMS/RMS/RESA or SQL tuning.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CHIPS.map((text) => (
              <button
                key={text}
                onClick={() => {
                  setSimQuery(text);
                  runClassifier(text);
                }}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 text-left text-xs text-violet-300 transition hover:bg-white/[0.08]"
              >
                “{text}”
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <input
              value={simQuery}
              onChange={(e) => setSimQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runClassifier(simQuery)}
              placeholder="Describe a retail support incident..."
              className="flex-1 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-xs text-white focus:border-violet-400 focus:outline-none"
            />
            <button
              onClick={() => runClassifier(simQuery)}
              className="shrink-0 rounded-2xl bg-gradient-to-r from-violet-400 to-cyan-500 px-5 py-3 text-xs font-extrabold text-black transition hover:opacity-95"
            >
              Classify & Route
            </button>
          </div>

          {simResult && (
            <div className="space-y-3 rounded-2xl border border-violet-500/30 bg-black/50 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">Classified Intent:</span>
                  <span className="rounded-lg border border-violet-800 bg-violet-950 px-2.5 py-1 font-mono text-xs font-bold text-violet-300">
                    {simResult.cat}
                  </span>
                </div>
                <div className="font-mono text-xs text-emerald-400">Confidence: {simResult.conf}%</div>
              </div>

              <div className="grid gap-3 text-xs sm:grid-cols-2">
                <div>
                  <div className="mb-1 font-mono font-semibold text-gray-400">Target Route:</div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3 font-mono text-violet-200">
                    {simResult.target}
                  </div>
                </div>
                <div>
                  <div className="mb-1 font-mono font-semibold text-gray-400">Pipeline:</div>
                  <div className="rounded-xl border border-white/5 bg-white/[0.03] p-3 text-gray-200">
                    {simResult.action}
                  </div>
                </div>
              </div>
            </div>
          )}
        </GlassCard>

        <GlassCard containerClassName="rounded-3xl" className="space-y-5">
          <div className="flex items-center gap-3 border-b border-white/5 pb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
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