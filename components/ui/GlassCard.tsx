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
  tilt?: number;
}

export default function GlassCard({
  children,
  className,
  containerClassName,
  onClick,
  interactive = true,
  tilt = 4,
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 25, stiffness: 300 });
  const smoothY = useSpring(mouseY, { damping: 25, stiffness: 300 });

  const rotXRaw = useMotionValue(0);
  const rotYRaw = useMotionValue(0);
  const rotateX = useSpring(rotXRaw, { stiffness: 180, damping: 20 });
  const rotateY = useSpring(rotYRaw, { stiffness: 180, damping: 20 });

  const spotlight = useMotionTemplate`radial-gradient(550px circle at ${smoothX}px ${smoothY}px, rgba(34,211,238,0.14), transparent 80%)`;
  const borderGlow = useMotionTemplate`radial-gradient(260px circle at ${smoothX}px ${smoothY}px, rgba(34,211,238,0.95), rgba(139,92,246,0.55) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    if (interactive && tilt > 0) {
      rotYRaw.set((x / rect.width - 0.5) * tilt * 2);
      rotXRaw.set(-(y / rect.height - 0.5) * tilt * 2);
    }
  };

  const handleLeave = () => {
    setIsHovered(false);
    rotXRaw.set(0);
    rotYRaw.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleLeave}
      onClick={onClick}
      whileHover={interactive ? { y: -4, transition: { duration: 0.2 } } : undefined}
      whileTap={onClick ? { scale: 0.985 } : undefined}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={cn(
        "group relative isolate overflow-hidden border border-white/10 bg-[rgba(12,16,28,0.72)] backdrop-blur-2xl transition-[border-color,box-shadow] duration-300",
        interactive &&
          "hover:shadow-[0_20px_45px_-12px_rgba(34,211,238,0.28),0_0_30px_-8px_rgba(139,92,246,0.25)]",
        containerClassName
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ background: spotlight }}
      />

      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[inherit] p-px"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{
          background: borderGlow,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)",
        }}
      />

      <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-1/2 top-0 h-full w-1/3 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[500%]" />
      </div>

      <div className={cn("relative h-full w-full p-6", className)}>{children}</div>
    </motion.div>
  );
}