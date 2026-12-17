"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Grid3X3, Layers } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import ScrambleText from "@/components/ui/ScrambleText";
import Typewriter from "@/components/ui/Typewriter";
import { GlowOrb } from "@/components/ui/GlowOrb";

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const services = [
  { label: "Enterprise Automation", target: "projects" },
  { label: "RAG & Qdrant Search", target: "lab" },
  { label: "Oracle PL/SQL Tuning", target: "lab" },
];

export default function HeroRow() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText("senthilmanimegalai7@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:h-[520px] md:grid-cols-3">
      {/* Hero Left Bento */}
      <GlassCard containerClassName="md:col-span-2 rounded-3xl" className="flex flex-col justify-between">
        <GlowOrb className="-right-20 -top-20" color="violet" />
        <GlowOrb className="-bottom-24 left-10" color="cyan" size={260} />

        <div className="flex items-start justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <Grid3X3 className="h-5 w-5 text-neutral-400" />
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-neutral-400">
            v2.1.0 • PROD
          </div>
        </div>

        <div className="my-auto space-y-5 py-4">
          <div className="flex h-8 items-center">
            <Typewriter />
          </div>
          <h2 className="text-4xl font-light leading-[0.95] tracking-tighter text-white md:text-6xl">
            AI Automation <br />
            <span className="font-serif italic text-neutral-500">engineered</span> for <br />
            production scale.
          </h2>
          <p className="max-w-lg text-sm leading-relaxed text-neutral-400">
            I do not treat AI as isolated prompt tests. I unite Oracle PL/SQL, dynamic DB IP routing,
            and FastAPI with RAG, Qdrant vector similarity, and deterministic guardrails.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 border-t border-white/5 pt-4">
          <button
            onClick={() => scrollTo("projects")}
            className="group flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <span className="border-b border-transparent transition-all group-hover:border-white">
              Explore Enterprise Systems
            </span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <button
            onClick={handleCopyEmail}
            className="group flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
          >
            <span className="border-b border-transparent transition-all group-hover:border-white">
              {copied ? "Copied Email!" : "Contact"}
            </span>
            {copied ? (
              <Check className="h-4 w-4 text-emerald-400" />
            ) : (
              <Copy className="h-4 w-4 transition-transform group-hover:scale-110" />
            )}
          </button>
        </div>
      </GlassCard>

      {/* Hero Right Bento */}
      <div className="flex h-full flex-col gap-4">
        <GlassCard containerClassName="flex-1 rounded-3xl" className="flex flex-col justify-between">
          <GlowOrb className="-right-16 -top-16" color="emerald" size={220} />

          <div className="flex items-center justify-between">
            <Layers className="h-6 w-6 text-neutral-400" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
              Capabilities
            </span>
          </div>
          <div>
            <h3 className="text-lg font-medium tracking-tight text-white">Services</h3>
            <ul className="mt-4 space-y-2 text-sm text-neutral-400">
              {services.map((s) => (
                <li
                  key={s.label}
                  onClick={() => scrollTo(s.target)}
                  className="group/item flex cursor-pointer items-center justify-between border-b border-white/5 pb-2 transition-colors hover:text-white"
                >
                  <span>{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-all group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 group-hover/item:opacity-100" />
                </li>
              ))}
            </ul>
          </div>
        </GlassCard>

        <GlassCard
          containerClassName="h-1/3 min-h-[110px] rounded-3xl border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10"
          className="flex items-center justify-center"
        >
          <div className="text-center">
            <ScrambleText
              text="PRODUCTION_READY"
              className="text-lg font-bold tracking-widest text-white"
            />
            <p className="mt-1 font-mono text-[10px] tracking-widest text-neutral-400">
              OPTIMIZED FOR ENTERPRISE AI
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}