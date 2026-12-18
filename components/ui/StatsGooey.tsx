"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";
import { Activity, Database, Users, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export default function StatsGooey() {
  const elapsed = useDynamicExperience();
  const [activeHover, setActiveHover] = useState<number | null>(null);

  const stats = [
    {
      id: 1,
      label: "Years in Retail Tech",
      value: `${elapsed.years}+`,
      sub: "TCS Lead Since 2017",
      icon: Activity,
      color: "from-[#00d2ff] to-[#0070f3]",
      glowColor: "rgba(0, 210, 255, 0.35)",
      textColor: "text-[#00d2ff]",
      pillBg: "bg-[#00d2ff]/10 border-[#00d2ff]/30 text-[#00d2ff]",
    },
    {
      id: 2,
      label: "Warehouses Governed",
      value: "13",
      sub: "Across UAE & Middle East",
      icon: Database,
      color: "from-[#00ff88] to-[#00d2ff]",
      glowColor: "rgba(0, 255, 136, 0.35)",
      textColor: "text-[#00ff88]",
      pillBg: "bg-[#00ff88]/10 border-[#00ff88]/30 text-[#00ff88]",
    },
    {
      id: 3,
      label: "Team Led as Lead",
      value: "13",
      sub: "40% Faster Ticket Resolution",
      icon: Users,
      color: "from-[#00d2ff] to-[#00ff88]",
      glowColor: "rgba(0, 235, 180, 0.35)",
      textColor: "text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#00ff88]",
      pillBg: "bg-[#00d2ff]/10 border-[#00ff88]/30 text-[#00ff88]",
    },
    {
      id: 4,
      label: "CRs & Batch Jobs",
      value: "65+",
      sub: "50 Deployed CRs + 15 Jobs",
      icon: CheckCircle2,
      color: "from-[#00ff88] to-[#0070f3]",
      glowColor: "rgba(0, 255, 136, 0.35)",
      textColor: "text-[#00ff88]",
      pillBg: "bg-[#00ff88]/10 border-[#00ff88]/30 text-[#00ff88]",
    },
    {
      id: 5,
      label: "Festive SLA Compliance",
      value: "95%",
      sub: "< 24hr Critical Fix SLA",
      icon: ShieldCheck,
      color: "from-[#0070f3] to-[#00d2ff]",
      glowColor: "rgba(0, 112, 243, 0.35)",
      textColor: "text-[#38bdf8]",
      pillBg: "bg-[#00d2ff]/10 border-[#00d2ff]/30 text-[#00d2ff]",
    },
  ];

  return (
    <div className="relative w-full py-4">
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id="gooey-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <div className="absolute inset-0 overflow-hidden pointer-events-none gooey-filter-container opacity-70">
        <div className="absolute top-1/2 left-[12%] -translate-y-1/2 w-48 h-48 rounded-full bg-[#00d2ff]/35 animate-goo-pulse blur-md" />
        <div className="absolute top-1/2 left-[32%] -translate-y-1/2 w-56 h-56 rounded-full bg-[#00ff88]/30 animate-liquid-float blur-md" />
        <div className="absolute top-1/2 left-[52%] -translate-y-1/2 w-52 h-52 rounded-full bg-[#0070f3]/30 animate-goo-pulse blur-md" />
        <div className="absolute top-1/2 left-[72%] -translate-y-1/2 w-48 h-48 rounded-full bg-[#00ff88]/28 animate-liquid-float blur-md" />
        <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-52 h-52 rounded-full bg-[#00d2ff]/30 animate-goo-pulse blur-md" />
      </div>

      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#00ff88] animate-ping" />
          <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#00ff88]">
            TCS Production Intelligence Telemetry
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#00d2ff]/10 border border-[#00d2ff]/30 text-[10px] font-mono text-[#00d2ff]">
          <Zap className="w-3 h-3 text-[#00ff88]" />
          <span>Real-time DB Sync</span>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((s, idx) => {
          const Icon = s.icon;
          const isHovered = activeHover === s.id;

          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 35, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ type: "spring", stiffness: 180, damping: 20, delay: idx * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onMouseEnter={() => setActiveHover(s.id)}
              onMouseLeave={() => setActiveHover(null)}
              className="relative group p-6 rounded-3xl border border-white/10 bg-[rgba(4,10,18,0.88)] backdrop-blur-2xl overflow-hidden cursor-default transition-all duration-300 hover:border-[#00ff88]/40 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.85)]"
              style={{
                boxShadow: isHovered ? `0 20px 40px -10px ${s.glowColor}` : undefined,
              }}
            >
              <div className="absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#00d2ff]/10 via-transparent to-[#00ff88]/10 pointer-events-none" />

              <div className="flex items-center justify-between mb-4">
                <span className={`text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${s.pillBg}`}>
                  Metric 0{s.id}
                </span>
                <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-400 group-hover:text-white group-hover:border-[#00ff88]/40 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="my-2">
                <div className={`font-mono text-4xl lg:text-5xl font-black tracking-tight ${s.textColor}`}>
                  {s.value}
                </div>
              </div>

              <div className="mt-3 space-y-0.5">
                <div className="text-sm font-bold text-white group-hover:text-neutral-100 transition-colors">
                  {s.label}
                </div>
                <div className="text-xs font-mono text-neutral-400">{s.sub}</div>
              </div>

              <div className="mt-4 h-1 w-full rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: false }}
                  transition={{ duration: 1.2, delay: idx * 0.1 }}
                  className={`h-full bg-gradient-to-r ${s.color}`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}