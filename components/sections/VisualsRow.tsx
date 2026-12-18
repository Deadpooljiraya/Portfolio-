"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Send, Sparkles } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { asset } from "@/lib/paths";

const chips = ["Python · FastAPI", "Oracle PL/SQL", "RAG · Qdrant", "99.8% SLA"];

export default function VisualsRow() {
  return (
    <div className="grid grid-cols-1 gap-4 md:h-[320px] md:grid-cols-4">
      <GlassCard
        containerClassName="md:col-span-1 rounded-3xl"
        className="min-h-[300px] p-0 md:min-h-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-amber-500/10 to-transparent" />
        <Image
          src={asset("/avatar.png")}
          alt="Senthil Manimegalaiii 3D Avatar"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 z-10 md:bottom-6 md:left-6">
          <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 sm:text-xs">
            Avatar
          </p>
          <p className="text-xs font-medium text-white sm:text-sm">Senthil Manimegalaiii</p>
        </div>
      </GlassCard>

      <GlassCard
        containerClassName="md:col-span-3 rounded-3xl bg-neutral-900"
        className="flex flex-col items-center justify-center text-center"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-10 top-0 h-56 w-56 rounded-full bg-cyan-500/20 blur-3xl"
          animate={{ x: [0, 60, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl"
          animate={{ x: [0, -60, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(to right, #4f4f4f2e 1px, transparent 1px), linear-gradient(to bottom, #4f4f4f2e 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage: "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 60% 50% at 50% 50%, #000 70%, transparent 100%)",
          }}
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
            <Sparkles className="h-3 w-3" />
            Open to opportunities
          </span>

          <h3 className="mt-4 text-2xl font-light tracking-tight text-white md:text-3xl">
            Where{" "}
            <span className="font-serif italic text-cyan-300">enterprise reliability</span>
            <br className="hidden sm:inline" /> meets{" "}
            <span className="font-serif italic text-violet-300">generative AI</span>.
          </h3>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] text-neutral-300"
              >
                {c}
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:senthilmanimegalai7@gmail.com?subject=Opportunity%20Discussion%20with%20Senthil"
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black shadow-lg transition-colors hover:bg-neutral-200"
            >
              <Send className="h-4 w-4" />
              Start Collaborating
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={asset("/Senthil-Somasundaram-Resume.pdf")}
              download="Senthil-Somasundaram-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:border-cyan-400/50 hover:bg-white/10"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </motion.a>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}