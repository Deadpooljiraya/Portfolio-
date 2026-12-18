"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { LayoutTemplate, Sparkles } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import FlagWave from "@/components/ui/FlagWave";

export default function VisualsRow() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:h-[380px]">
      {/* Photo Showcase Card */}
      <GlassCard
        direction="left"
        containerClassName="lg:col-span-4 rounded-3xl overflow-hidden relative group min-h-[340px] lg:min-h-0 border-[#00d2ff]/20 hover:border-[#00ff88]/50"
        className="p-0"
      >
        {/* Dual Cyber Blue & Neon Green Ambient Halo */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0070f3]/25 via-[#00d2ff]/15 to-[#00ff88]/20 opacity-80 group-hover:opacity-100 transition-opacity duration-700" />

        <Image
          src="/pratheepa.png"
          alt="Pratheepa Balasubramaniam"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 35vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />

        {/* Cinematic Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

        {/* Dynamic Badge */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#00ff88]/30 text-[#00ff88] text-[11px] font-mono shadow-[0_0_12px_rgba(0,255,136,0.2)]">
          <Sparkles className="w-3.5 h-3.5 text-[#00d2ff]" />
          <span>Retail Systems Architect</span>
        </div>

        <div className="absolute bottom-5 left-5 z-10">
          <p className="font-mono text-[10px] uppercase tracking-widest text-[#00d2ff]">
            Enterprise Profile
          </p>
          <h4 className="text-base font-bold text-white tracking-wide">
            <FlagWave text="Pratheepa Balasubramaniam" />
          </h4>
          <p className="text-xs text-neutral-300 font-mono mt-0.5">
            TCS &bull; 13 Distribution Centers (Middle East)
          </p>
        </div>
      </GlassCard>

      {/* Collaborating Bento */}
      <GlassCard
        direction="right"
        containerClassName="lg:col-span-8 rounded-3xl bg-neutral-900/90 relative overflow-hidden flex flex-col justify-center items-center text-center p-8 lg:p-12"
        className="flex flex-col justify-center items-center text-center"
      >
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00d2ff]/20 to-[#00ff88]/20 border border-[#00ff88]/30 flex items-center justify-center mx-auto text-[#00ff88]">
            <LayoutTemplate className="w-6 h-6" />
          </div>

          <h3 className="text-2xl sm:text-4xl font-light tracking-tight text-white leading-snug">
            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#00ff88]">
              “Operational excellence
            </span>{" "}
            is engineered in the details — from warehouse dock gates to intelligent algorithms.”
          </h3>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
            Bridging 8+ years of mission-critical retail supply chain infrastructure with
            next-generation AI agents, Qdrant vector retrieval, and deterministic business safeguards.
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:prathebala@gmail.com?subject=Enterprise%20Retail%20%26%20AI%20Discussion%20with%20Pratheepa"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] px-8 py-3 text-sm font-extrabold text-black shadow-xl shadow-[#00ff88]/20 hover:opacity-95 transition-all"
          >
            <span>Start Collaborating</span>
            <span>&rarr;</span>
          </motion.a>
        </div>

        {/* Cyber Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, #00d2ff2e 1px, transparent 1px), linear-gradient(to bottom, #00ff882e 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 50%, #000 70%, transparent 100%)",
          }}
        />
      </GlassCard>
    </div>
  );
}