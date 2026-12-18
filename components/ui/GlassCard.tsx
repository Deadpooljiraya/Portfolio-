"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  onClick?: () => void;
  interactive?: boolean;
  direction?: "left" | "right" | "up";
}

export default function GlassCard({
  children,
  className,
  containerClassName,
  onClick,
  interactive = true,
  direction = "up",
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 300 });

  // Neon Green & Electric Blue Dual Spotlight Halo
  const spotlight = useMotionTemplate`radial-gradient(550px circle at ${smoothX}px ${smoothY}px, rgba(0, 255, 136, 0.12), rgba(0, 210, 255, 0.10), transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Directional entry coordinates
  const initialOffset =
    direction === "left"
      ? { x: -60, y: 15, opacity: 0, rotate: -1 }
      : direction === "right"
      ? { x: 60, y: 15, opacity: 0, rotate: 1 }
      : { x: 0, y: 35, opacity: 0, rotate: 0 };

  return (
    <motion.div
      ref={cardRef}
      initial={initialOffset}
      whileInView={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
      viewport={{ once: false, amount: 0.1 }}
      transition={{
        type: "spring",
        damping: 22,
        stiffness: 140,
        mass: 0.8,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={interactive ? { y: -6, transition: { duration: 0.2 } } : undefined}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      className={cn(
        "group relative overflow-hidden border border-white/10 bg-[rgba(6,12,24,0.72)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-300",
        interactive &&
          "hover:border-[#00ff88]/40 hover:shadow-[0_20px_50px_-15px_rgba(0,255,136,0.18)]",
        containerClassName
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: spotlight }}
      />
      <div className={cn("relative h-full w-full p-6", className)}>{children}</div>
    </motion.div>
  );
}