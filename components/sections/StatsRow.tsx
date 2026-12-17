"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";

type StatProps = {
  value: number;
  max: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
  color: string;
};

function Stat({ value, max, decimals = 0, suffix = "", label, sub, color }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useMotionValue(0);
  const text = useTransform(count, (v) => v.toFixed(decimals) + suffix);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.6, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, value, count]);

  const frac = Math.min(value / max, 1);

  return (
    <GlassCard
      containerClassName="rounded-3xl"
      className="flex flex-col items-center gap-3 text-center"
    >
      <div ref={ref} className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className={`h-full w-full -rotate-90 ${color}`}>
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.12}
            strokeWidth="6"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="263.893"
            initial={false}
            animate={{ strokeDashoffset: inView ? 263.893 * (1 - frac) : 263.893 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            style={{ filter: "drop-shadow(0 0 5px currentColor)" }}
          />
        </svg>
        <motion.span
          className={`absolute inset-0 flex items-center justify-center font-mono text-xl font-black ${color}`}
        >
          {text}
        </motion.span>
      </div>
      <div>
        <div className="text-xs font-semibold text-white">{label}</div>
        <div className="mt-0.5 text-[10px] text-gray-400">{sub}</div>
      </div>
    </GlassCard>
  );
}

export default function StatsRow() {
  const elapsed = useDynamicExperience();

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <Stat
        value={parseFloat(elapsed.years)}
        max={10}
        decimals={1}
        suffix="+"
        label="Years Experience"
        sub="Since Nov 2021"
        color="text-cyan-400"
      />
      <Stat
        value={elapsed.months}
        max={120}
        label="Total Service Months"
        sub="TCS Landmark Support"
        color="text-violet-400"
      />
      <Stat
        value={99.8}
        max={100}
        decimals={1}
        suffix="%"
        label="SLA Compliance"
        sub="Client Award Recognition"
        color="text-emerald-400"
      />
      <Stat
        value={98}
        max={100}
        suffix="%"
        label="Manual Effort Saved"
        sub="PASS User Automation"
        color="text-rose-400"
      />
    </div>
  );
}