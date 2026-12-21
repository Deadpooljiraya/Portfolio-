"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { observeReveal } from "@/lib/reveal";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  onClick?: () => void;
  interactive?: boolean;
  tilt?: number;
  reveal?: boolean;
  from?: "auto" | "left" | "right" | "up" | "scale";
  delay?: number;
  float?: boolean;
}

export default function GlassCard({
  children,
  className,
  containerClassName,
  onClick,
  interactive = true,
  reveal = true,
  from = "auto",
  delay = 0,
  float = true,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !reveal) return;
    return observeReveal(el, from);
  }, [reveal, from]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={interactive ? handleMove : undefined}
      style={{ "--rd": `${delay}s` } as React.CSSProperties}
      className={cn(
        "glass-card group relative isolate overflow-hidden border border-white/10 bg-[rgba(5, 9, 16,0.88)]",
        reveal && "rv",
        reveal && float && "is-float",
        interactive && "is-int",
        containerClassName
      )}
    >
      {interactive && <div className="glass-spot" />}
      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <div className={cn("relative h-full w-full p-6", className)}>{children}</div>
    </div>
  );
}