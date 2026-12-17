"use client";

import { motion, useReducedMotion } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "scale";

const offsets: Record<Direction, { x: number; y: number; scale: number }> = {
  up: { x: 0, y: 48, scale: 1 },
  down: { x: 0, y: -32, scale: 1 },
  left: { x: -64, y: 0, scale: 1 },
  right: { x: 64, y: 0, scale: 1 },
  scale: { x: 0, y: 24, scale: 0.94 },
};

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  direction?: Direction;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  const o = offsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, x: o.x, y: o.y, scale: o.scale }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}