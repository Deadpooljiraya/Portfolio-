"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, AlertTriangle, TrendingUp, Cpu, Layers } from "lucide-react";
import { Project } from "@/lib/data";

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 20, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-cyan-500/40 bg-[#070b14]/95 p-6 sm:p-10 shadow-2xl text-white space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400 bg-cyan-950/60 border border-cyan-800/40 px-3 py-1 rounded-full">
                  {project.cat}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mt-3">{project.title}</h3>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">{project.tagline}</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Problem & Impact */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-300">
                  <AlertTriangle className="w-4 h-4" /> The Operational Bottleneck
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{project.problem}</p>
              </div>
              <div className="p-5 rounded-2xl bg-black/40 border border-white/5 space-y-2">
                <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                  <TrendingUp className="w-4 h-4" /> Verified Production Impact
                </h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{project.impact}</p>
              </div>
            </div>

            {/* Solution List */}
            <div className="p-5 rounded-2xl bg-black/40 border border-white/5 space-y-3">
              <h4 className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-cyan-300">
                <Cpu className="w-4 h-4" /> Technical Architecture & Engineering Decisions
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300">
                {project.solution.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-cyan-400 font-bold shrink-0 mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Badges */}
            <div className="space-y-2 pt-2">
              <h4 className="text-xs font-mono text-gray-400 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-cyan-400" /> Technical Stack & Protocols:
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-cyan-200"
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