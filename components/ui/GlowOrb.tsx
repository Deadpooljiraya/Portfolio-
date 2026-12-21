"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const colors = {
  cyan: "rgba(140, 255, 46,0.35)",
  violet: "rgba(30, 144, 255,0.35)",
  rose: "rgba(95, 182, 255,0.3)",
  emerald: "rgba(16,185,129,0.3)",
} as const;

export function GlowOrb({
  className,
  color = "cyan",
  size = 320,
}: {
  className?: string;
  color?: keyof typeof colors;
  size?: number;
}) {
  return (
    <motion.div
      aria-hidden
      className={cn("pointer-events-none absolute -z-10 rounded-full blur-3xl", className)}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${colors[color]} 0%, transparent 70%)`,
      }}
      animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.95, 0.5], x: [0, 30, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default GlowOrb;