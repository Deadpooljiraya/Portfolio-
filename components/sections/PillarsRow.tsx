"use client";

import { Bot, Database, ShieldAlert } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const colorMap = {
  cyan: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  violet: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
} as const;

const pillars = [
  {
    icon: ShieldAlert,
    title: "Production Incident & RCA Ownership",
    desc: "Carried production support responsibilities for SIM, Sahla, RFID, and POS stores across UAE & KSA. Sustained 99.8% SLA and verified Root Cause Analysis.",
    color: "cyan" as const,
  },
  {
    icon: Database,
    title: "Oracle Dual-DB Topology",
    desc: "Mastery of Central Office (CO) and Store Back Office (BO) routing. Dynamic IP lookups, Explain Plan cost optimization, and SELECT FOR UPDATE NOWAIT row locks.",
    color: "violet" as const,
  },
  {
    icon: Bot,
    title: "Vector Search, RAG & Agents",
    desc: "Engineering RAG architectures with Qdrant vector databases, recursive chunking with overlap, cosine similarity calculations, and Server-Sent Events telemetry.",
    color: "emerald" as const,
  },
];

export default function PillarsRow() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {pillars.map((p) => {
        const Icon = p.icon;
        return (
          <GlassCard key={p.title} containerClassName="rounded-3xl" className="space-y-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${colorMap[p.color]}`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">{p.title}</h3>
            <p className="text-xs leading-relaxed text-gray-400">{p.desc}</p>
          </GlassCard>
        );
      })}
    </div>
  );
}