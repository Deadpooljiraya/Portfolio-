"use client";

import React from "react";
import { ROADMAP } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";

export default function RoadmapSection() {
  return (
    <section className="space-y-6">
      <div className="border-b border-white/5 pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400">
          CHAPTER 03 // CONCEPTUAL RIGOR
        </span>
        <h2 className="text-2xl font-black text-white mt-1">AI Engineering Progression Matrix</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {ROADMAP.map((topic, i) => {
          const badgeColor =
            topic.status === "Mastered"
              ? "bg-emerald-950 text-emerald-300 border-emerald-800"
              : topic.status === "In Progress"
              ? "bg-cyan-950 text-cyan-300 border-cyan-800"
              : "bg-white/5 text-gray-400 border-white/10";
          return (
            <GlassCard key={topic.name} containerClassName="rounded-2xl" className="space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold text-white font-mono">
                  0{i + 1}. {topic.name}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${badgeColor}`}>
                  {topic.status}
                </span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{topic.desc}</p>
            </GlassCard>
          );
        })}
      </div>

      <GlassCard containerClassName="rounded-3xl" className="space-y-3">
        <h3 className="font-bold text-white text-base">The Core Production Principle I Stand By in Interviews</h3>
        <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-xs sm:text-sm text-cyan-300 font-mono leading-relaxed">
          “Use LLMs for natural language understanding, intent extraction, and explanation. <br />
          Use deterministic software, database constraints, and validated APIs for critical business rules and financial transactions. <br />
          Never let a probabilistic model be the unverified authority over enterprise operations.”
        </div>
      </GlassCard>
    </section>
  );
}