"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, MessageSquare } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/data";
import GlassCard from "@/components/ui/GlassCard";
import ProjectModal from "@/components/modals/ProjectModal";
import { asset } from "@/lib/paths";

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.cat)))];
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  const hasEmptyCell = filtered.length % 2 === 1;

  return (
    <section id="projects" className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/5 pb-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
            CHAPTER 01 // PRODUCTION BUILDS
          </span>
          <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            Enterprise Automation & AI Systems
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                filter === cat
                  ? "bg-cyan-500 font-bold text-black shadow-[0_0_15px_rgba(140, 255, 46,0.4)]"
                  : "border border-white/5 bg-white/5 text-gray-400 hover:text-white"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map((p) => (
          <GlassCard
            key={p.id}
            containerClassName="rounded-[2rem] cursor-pointer"
            className="flex h-full flex-col justify-between gap-5"
            onClick={() => setSelectedProject(p)}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="rounded-full border border-cyan-800/40 bg-cyan-950/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
                  {p.cat}
                </span>
                <span className="font-mono text-xs text-gray-500">Click to inspect</span>
              </div>
              <h3 className="text-xl font-bold text-white transition-colors group-hover:text-cyan-300">
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed text-gray-400">{p.tagline}</p>
            </div>

            <div className="space-y-4 border-t border-white/5 pt-4">
              <div className="flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/5 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-gray-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-cyan-400 transition-transform group-hover:translate-x-1">
                <span>View architectural deep dive</span>
                <span>→</span>
              </div>
            </div>
          </GlassCard>
        ))}

        {hasEmptyCell && (
          <GlassCard
            containerClassName="rounded-[2rem] border-dashed border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 via-transparent to-violet-500/10"
            className="flex h-full flex-col items-center justify-center gap-4 text-center"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400"
            >
              <MessageSquare className="h-6 w-6" />
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">Have a similar problem?</h3>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-gray-400">
                Support automation, Oracle performance or a RAG assistant for your team.
                Let&apos;s talk about what I can build for you.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() =>
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-xs font-extrabold text-black transition hover:opacity-95"
              >
                Get in touch
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={asset("/Senthil-Somasundaram-Resume.pdf")}
                download="Senthil-Somasundaram-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
            </div>
          </GlassCard>
        )}
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}