"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export type Variant = "none" | "rise" | "rise3d" | "curtain" | "zoom" | "slide" | "tilt";

interface ChapterProps {
  id: string;
  index: number;
  total: number;
  label: string;
  variant?: Variant;
  exit?: boolean;
  marker?: boolean;
  children: ReactNode;
}

const pad = (n: number) => String(n).padStart(2, "0");

export default function Chapter({
  id,
  index,
  total,
  label,
  variant = "rise",
  exit = true,
  marker = true,
  children,
}: ChapterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"full" | "lite" | "off">("full");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lite = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
    setMode(reduce ? "off" : lite ? "lite" : "full");

    // re-measure once everything has finished loading
    const remeasure = () => window.dispatchEvent(new Event("resize"));
    const t = setTimeout(remeasure, 400);
    window.addEventListener("load", remeasure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", remeasure);
    };
  }, []);

  const { scrollYProgress: pIn } = useScroll({
    target: ref,
    offset: ["start end", "start 0.55"],
  });
  const { scrollYProgress: pOut } = useScroll({
    target: ref,
    offset: ["end 0.6", "end 0.05"],
  });

  const e = useTransform(pIn, (v) => 1 - Math.pow(1 - v, 3));
  const opacity = useTransform(e, [0, 0.6], [0, 1]);
  const y = useTransform(e, [0, 1], [90, 0]);
  const yLite = useTransform(e, [0, 1], [36, 0]);
  const rotateX = useTransform(e, [0, 1], [14, 0]);
  const scaleIn = useTransform(e, [0, 1], [0.86, 1]);
  const scaleSoft = useTransform(e, [0, 1], [0.95, 1]);
  const x = useTransform(e, [0, 1], ["-9%", "0%"]);
  const xRight = useTransform(e, [0, 1], ["9%", "0%"]);
  const clip = useTransform(e, (v) =>
    v >= 0.995
      ? "none"
      : `inset(${(1 - v) * 14}% ${(1 - v) * 10}% 0% ${(1 - v) * 10}% round ${(1 - v) * 40}px)`
  );

  const exitE = useTransform(pOut, (v) => v * v);
  const exitScale = useTransform(exitE, [0, 1], [1, 0.94]);
  const exitOpacity = useTransform(exitE, [0, 1], [1, 0.3]);
  const exitOpacityLite = useTransform(exitE, [0, 1], [1, 0.55]);

  const lite = mode === "lite";

  const markerEl = marker ? (
    <div className="mb-1 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-cyan-400/80">
      <span>
        {pad(index + 1)} / {pad(total)}
      </span>
      <motion.span
        style={mode === "off" ? undefined : { scaleX: e }}
        className="h-px flex-1 origin-left bg-gradient-to-r from-cyan-400/60 via-violet-500/40 to-transparent"
      />
      <span className="text-neutral-500">{label}</span>
    </div>
  ) : null;

  // Intro (or any "none" chapter) and reduced motion: a plain block, nothing can transform it
  if (variant === "none" || mode === "off") {
    return (
      <div ref={ref} id={`chapter-${id}`} className="scroll-mt-16">
        <div className="flex flex-col gap-6">
          {markerEl}
          {children}
        </div>
      </div>
    );
  }

  const inStyle: Record<string, unknown> =
    lite || variant === "rise"
      ? { y: lite ? yLite : y, opacity }
      : variant === "rise3d"
      ? { y, rotateX, opacity, transformPerspective: 1200, transformOrigin: "50% 0%" }
      : variant === "curtain"
      ? { clipPath: clip, opacity, y: yLite }
      : variant === "zoom"
      ? { scale: scaleIn, opacity }
      : variant === "slide"
      ? { x, opacity }
      : { x: xRight, y: yLite, scale: scaleSoft, opacity };

  const outStyle: Record<string, unknown> = !exit
    ? {}
    : lite
    ? { opacity: exitOpacityLite }
    : { scale: exitScale, opacity: exitOpacity, transformOrigin: "50% 100%" };

  return (
    <div ref={ref} id={`chapter-${id}`} className="scroll-mt-16">
      <motion.div style={outStyle}>
        <motion.div style={inStyle} className="flex flex-col gap-6">
          {markerEl}
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}