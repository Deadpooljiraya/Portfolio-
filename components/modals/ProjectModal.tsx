"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Cpu, Layers, TrendingUp, X } from "lucide-react";
import type { Project } from "@/lib/data";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl space-y-6 overflow-y-auto rounded-3xl border border-violet-500/40 bg-[#070b14]/95 p-6 text-white shadow-2xl sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="rounded-full border border-violet-800/40 bg-violet-950/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-400">
                  {project.cat}
                </span>
                <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">{project.title}</h3>
                <p className="mt-1 text-xs text-gray-400 sm:text-sm">{project.tagline}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close"
                className="rounded-xl border border-white/10 bg-white/5 p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-white/5 bg-black/40 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="h-4 w-4" /> The Operational Bottleneck
                </h4>
                <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">{project.problem}</p>
              </div>
              <div className="space-y-2 rounded-2xl border border-white/5 bg-black/40 p-5">
                <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <TrendingUp className="h-4 w-4" /> Verified Production Impact
                </h4>
                <p className="text-xs leading-relaxed text-gray-300 sm:text-sm">{project.impact}</p>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-white/5 bg-black/40 p-5">
              <h4 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-violet-300">
                <Cpu className="h-4 w-4" /> Technical Architecture & Engineering Decisions
              </h4>
              <ul className="space-y-2.5 text-xs text-gray-300 sm:text-sm">
                {project.solution.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0 font-bold text-violet-400">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 pt-2">
              <h4 className="flex items-center gap-2 font-mono text-xs text-gray-400">
                <Layers className="h-3.5 w-3.5 text-violet-400" /> Technical Stack & Protocols:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-violet-200"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}