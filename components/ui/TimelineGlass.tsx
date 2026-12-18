"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

export interface TimelineItem {
  period: string;
  title: string;
  subtitle?: string;
  tag?: string;
  points?: string[];
  tech?: string[];
}

export default function TimelineGlass({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={ref} className="relative pl-8">
      {/* Background Track Line */}
      <div className="absolute bottom-2 left-3 top-2 w-px bg-white/10" />

      {/* Dynamic Laser Progress Line in Electric Blue to Neon Green */}
      <motion.div
        style={{ scaleY }}
        className="absolute bottom-2 left-3 top-2 w-px origin-top bg-gradient-to-b from-[#00d2ff] via-[#0070f3] to-[#00ff88] shadow-[0_0_12px_rgba(0,255,136,0.85)]"
      />

      <div className="space-y-6">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Pulsing Node Dot */}
            <span className="absolute -left-[28px] top-7 flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 animate-ping rounded-full bg-[#00ff88]/40" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-[#00ff88] shadow-[0_0_12px_#00ff88]" />
            </span>

            <GlassCard
              direction={i % 2 === 0 ? "left" : "right"}
              containerClassName="rounded-2xl"
              className="space-y-3 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#00d2ff]">
                  {item.period}
                </span>
                {item.tag && (
                  <span className="rounded-full border border-[#00ff88]/30 bg-[#00ff88]/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-[#00ff88]">
                    {item.tag}
                  </span>
                )}
              </div>
              <div>
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                {item.subtitle && (
                  <p className="mt-0.5 text-xs font-mono text-neutral-400">{item.subtitle}</p>
                )}
              </div>
              {item.points && (
                <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
                  {item.points.map((p, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="shrink-0 text-[#00ff88]">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.tech && (
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/5 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-neutral-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}