"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[60] h-[3.5px] origin-left bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] shadow-[0_0_12px_rgba(0,255,136,0.85)]"
    />
  );
}