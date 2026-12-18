"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Grid3X3, Layers } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import ScrambleText from "@/components/ui/ScrambleText";
import Typewriter from "@/components/ui/Typewriter";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const services = [
  { label: "Oracle WMS Architecture (ORWMS)", target: "projects" },
  { label: "RMS, RIM & RESA Integration", target: "projects" },
  { label: "Autonomous 15-Job PL/SQL Batch Engines", target: "lab" },
  { label: "Retail RAG & Vector Incident Diagnostics", target: "lab" },
];

export default function HeroRow() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("prathebala@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:h-[540px]">
      <GlassCard
        direction="left"
        containerClassName="lg:col-span-8 rounded-[2rem] border-[#00d2ff]/30 bg-[rgba(4,10,18,0.88)]"
        className="flex flex-col justify-between p-8 sm:p-10"
      >
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#00ff88]/20 bg-[#00ff88]/10 text-[#00ff88] shadow-[0_0_14px_rgba(0,255,136,0.12)]">
            <Grid3X3 className="h-5 w-5" />
          </div>
          <div className="rounded-full border border-[#00ff88]/25 bg-[#00ff88]/10 px-3.5 py-1 font-mono text-xs text-[#00ff88]">
            TCS ORWMS • PRODUCTION LEAD
          </div>
        </div>

        <div className="my-auto space-y-5 py-4">
          <div className="flex h-8 items-center">
            <Typewriter />
          </div>

          <h2 className="max-w-4xl text-4xl font-light leading-[0.9] tracking-tighter text-white sm:text-6xl lg:text-7xl">
            Retail supply chains <br />
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] via-[#00ff88] to-[#38bdf8]">
              orchestrated
            </span>{" "}
            with <br />
            Oracle &amp; AI.
          </h2>

          <p className="max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            8+ years at Tata Consultancy Services (TCS) leading Oracle Retail WMS across 13 Middle East distribution
            centers. Spearheaded 50 deployed change requests, 15 automated PL/SQL batch jobs, and 40 operational SOPs.
            Now uniting deep warehouse domain knowledge with vector embeddings, Qdrant RAG pipelines, and deterministic automation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-5">
          <button
            onClick={() => scrollTo("projects")}
            className="group flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
          >
            <span className="border-b border-transparent transition-all group-hover:border-[#00ff88]">
              Explore Enterprise Systems
            </span>
            <ArrowUpRight className="h-4 w-4 text-[#00d2ff] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>

          <button
            onClick={handleCopyEmail}
            className="group flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-white"
          >
            <span className="border-b border-transparent transition-all group-hover:border-[#00d2ff]">
              {copied ? "Copied prathebala@gmail.com!" : "Copy Email"}
            </span>
            {copied ? (
              <Check className="h-4 w-4 text-[#00ff88]" />
            ) : (
              <Copy className="h-4 w-4 text-neutral-400 transition-transform group-hover:scale-110" />
            )}
          </button>
        </div>
      </GlassCard>

      <div className="lg:col-span-4 flex h-full flex-col gap-6">
        <GlassCard
          direction="right"
          containerClassName="flex-1 rounded-[2rem] border-[#00d2ff]/20 bg-[rgba(4,10,18,0.88)]"
          className="flex flex-col justify-between p-8"
        >
          <div className="flex items-center justify-between">
            <Layers className="h-6 w-6 text-[#00ff88]" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400">
              Core Competencies
            </span>
          </div>

          <div>
            <h3 className="text-xl font-bold tracking-tight text-white">Capabilities</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              {services.map((s) => (
                <li
                  key={s.label}
                  onClick={() => scrollTo(s.target)}
                  className="group/item flex cursor-pointer items-center justify-between border-b border-white/5 pb-2.5 transition-colors hover:text-white"
                >
                  <span className="text-xs font-medium">{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#00ff88] opacity-60 transition-all group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>

        <GlassCard
          direction="right"
          containerClassName="h-[140px] rounded-[2rem] border-[#00ff88]/25 bg-gradient-to-br from-[#00d2ff]/10 via-[#0070f3]/15 to-[#00ff88]/12"
          className="flex items-center justify-center text-center"
        >
          <div>
            <ScrambleText
              text="13_WAREHOUSES_PROD"
              className="text-lg font-bold tracking-[0.22em] text-white font-mono"
            />
            <p className="mt-1 font-mono text-[10px] tracking-[0.28em] text-[#00ff88]">
              TCS • RETAIL SYSTEMS • AI READY
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}