"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const colors = {
  blue: "rgba(0, 210, 255, 0.40)",
  green: "rgba(0, 255, 136, 0.38)",
  cobalt: "rgba(0, 112, 243, 0.34)",
  emerald: "rgba(16, 185, 129, 0.30)",
} as const;

export function GlowOrb({
  className,
  color = "green",
  size = 360,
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
      animate={{ scale: [1, 1.28, 1], opacity: [0.5, 0.98, 0.5], x: [0, 30, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

export default GlowOrb;