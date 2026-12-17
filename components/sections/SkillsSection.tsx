"use client";

import React from "react";
import { SKILLS } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";

export default function SkillsSection() {
  return (
    <section className="space-y-4">
      <div className="border-b border-white/5 pb-4">
        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400">
          TECHNICAL ARSENAL
        </span>
        <h2 className="text-2xl font-black text-white mt-1">Skills Matrix</h2>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SKILLS.map((s) => (
          <GlassCard key={s.group} containerClassName="rounded-3xl" className="space-y-2">
            <h3 className="text-sm font-bold text-cyan-300">{s.group}</h3>
            <p className="text-xs text-gray-400 leading-relaxed">{s.items}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}