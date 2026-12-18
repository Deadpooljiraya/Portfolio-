"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import ProjectModal from "@/components/modals/ProjectModal";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.cat)))];
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);

  return (
    <section id="projects" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00ff88]">
            CHAPTER 01 // PRODUCTION BUILDS
          </span>
          <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            Retail Systems, Leadership & AI Lab
          </h2>
        </div>

        {/* Filter Pills in Cyber Blue & Neon Green */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === cat
                  ? "bg-gradient-to-r from-[#00d2ff] to-[#00ff88] font-bold text-black shadow-[0_0_20px_rgba(0,255,136,0.35)]"
                  : "border border-white/10 bg-white/5 text-neutral-400 hover:text-white"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filtered.map((p, idx) => (
          <GlassCard
            key={p.id}
            direction={idx % 2 === 0 ? "left" : "right"}
            containerClassName="rounded-[2rem] cursor-pointer"
            className="flex flex-col justify-between gap-5 p-8"
            onClick={() => setSelectedProject(p)}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-[#00d2ff]/30 bg-[#00d2ff]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#00d2ff]">
                  {p.cat}
                </span>
                <span className="font-mono text-xs text-neutral-500">Click to inspect</span>
              </div>
              <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#00ff88]">
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed text-neutral-400">{p.tagline}</p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/5 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-neutral-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-[#00ff88] transition-transform group-hover:translate-x-1">
                <span>View architectural deep dive</span>
                <span>→</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}