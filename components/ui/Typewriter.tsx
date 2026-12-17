"use client";

import React, { useState, useEffect } from "react";
import { ROLES } from "@/lib/data";

export default function Typewriter() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const currentRole = ROLES[roleIndex];
    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          setCharIndex((prev) => prev + 1);
          if (charIndex + 1 === currentRole.length) {
            setIsPaused(true);
            setTimeout(() => {
              setIsPaused(false);
              setIsDeleting(true);
            }, 1800);
          }
        } else {
          setCharIndex((prev) => prev - 1);
          if (charIndex - 1 === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % ROLES.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex, isPaused]);

  return (
    <span className="font-mono text-cyan-300 text-sm sm:text-xl">
      {ROLES[roleIndex].substring(0, charIndex)}
      <span className="w-2 h-5 bg-cyan-400 animate-pulse ml-1 inline-block align-middle" />
    </span>
  );
}