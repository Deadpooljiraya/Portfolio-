"use client";

import React, { useEffect, useRef } from "react";

interface Drop {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
  speed: number;
  color: string;
}

export default function WaterRipple() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const drops: Drop[] = [];
    const colors = [
      "rgba(244, 63, 94, ", // Rose
      "rgba(168, 85, 247, ", // Violet
      "rgba(251, 191, 36, ", // Amber Gold
      "rgba(34, 211, 238, ", // Cyan
    ];

    const addDrop = (x: number, y: number, isBig = false) => {
      const color = colors[Math.floor(Math.random() * colors.length)];
      drops.push({
        x,
        y,
        radius: 1,
        maxRadius: isBig ? Math.random() * 90 + 70 : Math.random() * 45 + 25,
        opacity: isBig ? 0.75 : 0.45,
        speed: isBig ? 2.4 : 1.2,
        color,
      });
    };

    // Click to create ripple wave
    const handleClick = (e: MouseEvent) => {
      addDrop(e.clientX, e.clientY, true);
      setTimeout(() => addDrop(e.clientX, e.clientY, false), 120);
    };
    window.addEventListener("pointerdown", handleClick);

    // Random natural ambient raindrops
    const dropTimer = setInterval(() => {
      if (drops.length < 18) {
        addDrop(
          Math.random() * width,
          Math.random() * height,
          Math.random() > 0.7
        );
      }
    }, 900);

    let animationId: number;
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.radius += d.speed;
        d.opacity *= 0.965;

        // Outer ripple ring
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${d.color}${d.opacity})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Inner echo wave
        if (d.radius > 12) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = `${d.color}${d.opacity * 0.5})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        if (d.opacity <= 0.01 || d.radius >= d.maxRadius) {
          drops.splice(i, 1);
        }
      }

      animationId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointerdown", handleClick);
      clearInterval(dropTimer);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[4] opacity-80"
    />
  );
}