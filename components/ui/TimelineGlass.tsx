"use client";

import { useRef } from "react";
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
      <div className="absolute bottom-2 left-3 top-2 w-px bg-white/10" />
      <motion.div
        style={{ scaleY }}
        className="absolute bottom-2 left-3 top-2 w-px origin-top bg-gradient-to-b from-cyan-400 via-violet-500 to-rose-500 shadow-[0_0_12px_rgba(140, 255, 46,0.8)]"
      />

      <div className="space-y-5">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <span className="absolute -left-[28px] top-7 flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 animate-ping rounded-full bg-cyan-400/40" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#8cff2e]" />
            </span>

            <GlassCard containerClassName="rounded-2xl" className="space-y-3" tilt={2}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-cyan-400">{item.period}</span>
                {item.tag && (
                  <span className="rounded-full border border-cyan-800/40 bg-cyan-950/60 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                    {item.tag}
                  </span>
                )}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white sm:text-base">{item.title}</h4>
                {item.subtitle && <p className="mt-0.5 text-xs text-gray-400">{item.subtitle}</p>}
              </div>
              {item.points && (
                <ul className="space-y-1.5 text-xs leading-relaxed text-gray-300">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="shrink-0 text-cyan-400">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              )}
              {item.tech && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-white/5 bg-black/40 px-2.5 py-1 font-mono text-[10px] text-gray-300"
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