"use client";

import { motion, useReducedMotion } from "framer-motion";

export function FlagWave({
  text,
  className,
  startIndex = 0,
}: {
  text: string;
  className?: string;
  startIndex?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block whitespace-pre"
          style={{ transformOrigin: "left center" }}
          animate={
            reduce
              ? undefined
              : {
                  y: [0, -4, 0, 4, 0],
                  rotate: [0, -2, 0, 2, 0],
                  skewY: [0, -6, 0, 6, 0],
                  textShadow: [
                    "0 0 0px rgba(34,211,238,0)",
                    "0 0 14px rgba(34,211,238,0.7)",
                    "0 0 0px rgba(34,211,238,0)",
                    "0 0 14px rgba(139,92,246,0.6)",
                    "0 0 0px rgba(34,211,238,0)",
                  ],
                }
          }
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (startIndex + i) * 0.09,
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default FlagWave;