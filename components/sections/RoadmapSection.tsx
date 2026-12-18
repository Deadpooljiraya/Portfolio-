"use client";

import { ROADMAP } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";

export default function RoadmapSection() {
  return (
    <section className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
          CHAPTER 03 // CONCEPTUAL RIGOR
        </span>
        <h2 className="mt-1 text-2xl font-black text-white">
          Retail Systems & AI Progression Matrix
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {ROADMAP.map((topic, i) => {
          const badgeColor =
            topic.status === "Mastered"
              ? "bg-emerald-950 text-emerald-300 border-emerald-800"
              : topic.status === "In Progress"
              ? "bg-violet-950 text-violet-300 border-violet-800"
              : "bg-white/5 text-gray-400 border-white/10";
          return (
            <GlassCard key={topic.name} containerClassName="rounded-2xl" className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm font-bold text-white">
                  {String(i + 1).padStart(2, "0")}. {topic.name}
                </span>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${badgeColor}`}
                >
                  {topic.status}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-gray-400">{topic.desc}</p>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard containerClassName="rounded-3xl" className="space-y-3">
        <h3 className="text-base font-bold text-white">The AI Transition Principle</h3>
        <div className="rounded-xl border border-white/5 bg-black/40 p-4 font-mono text-xs leading-relaxed text-violet-300 sm:text-sm">
          “Use LLMs for understanding, search, and explanation. <br />
          Use validated Oracle data, business rules, and human approval for inventory, pricing, and financial decisions. <br />
          Domain expertise must always govern the AI, not the other way around.”
        </div>
      </GlassCard>
    </section>
  );
}