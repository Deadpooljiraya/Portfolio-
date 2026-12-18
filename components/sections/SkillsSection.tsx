"use client";

import { SKILLS } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";

export default function SkillsSection() {
  return (
    <section className="space-y-4">
      <div className="border-b border-white/5 pb-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
          TECHNICAL ARSENAL
        </span>
        <h2 className="mt-1 text-2xl font-black text-white">Skills Matrix</h2>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s) => (
          <GlassCard key={s.group} containerClassName="rounded-3xl" className="space-y-2">
            <h3 className="text-sm font-bold text-violet-300">{s.group}</h3>
            <p className="text-xs leading-relaxed text-gray-400">{s.items}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}