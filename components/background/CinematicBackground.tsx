"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CinematicBackground() {
  const [cursor, setCursor] = useState({ x: -1000, y: -1000 });
  const [isClient, setIsClient] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    setIsClient(true);
    const handleMouseMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Particle Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 0.6,
      color: Math.random() > 0.5 ? "rgba(34, 211, 238, " : "rgba(168, 85, 247, ",
    }));

    let animationFrameId: number;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + "0.45)";
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Radial Base Lights */}
      <div
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundColor: "#030407",
          backgroundImage: `
            radial-gradient(circle at 12% 18%, rgba(34, 211, 238, 0.12) 0%, transparent 40%),
            radial-gradient(circle at 88% 22%, rgba(168, 85, 247, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 50% 80%, rgba(244, 63, 94, 0.08) 0%, transparent 50%),
            linear-gradient(180deg, #030407 0%, #060913 50%, #020305 100%)
          `,
        }}
      />

      {/* Floating Particles Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-60" />

      {/* Ambient Mouse Cursor Spotlight */}
      {isClient && (
        <div
          className="fixed pointer-events-none z-[1] transition-transform duration-75 ease-out"
          style={{
            left: `${cursor.x}px`,
            top: `${cursor.y}px`,
            width: "600px",
            height: "600px",
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, rgba(34, 211, 238, 0.08) 0%, rgba(168, 85, 247, 0.04) 35%, transparent 70%)",
          }}
        />
      )}

      {/* Noise Texture */}
      <div
        className="fixed inset-0 z-[2] pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Subtle Architectural Grid */}
      <div
        className="fixed inset-0 z-[2] pointer-events-none opacity-20"
        style={{
          backgroundSize: "64px 64px",
          backgroundImage:
            "linear-gradient(to right, rgba(255, 255, 255, 0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 1px, transparent 1px)",
          maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, transparent 75%)",
        }}
      />

      {/* Film Scanline */}
      <div
        className="fixed inset-0 z-[3] pointer-events-none opacity-30"
        style={{
          background: "linear-gradient(180deg, transparent 50%, rgba(0, 0, 0, 0.3) 51%)",
          backgroundSize: "100% 4px",
        }}
      />
    </>
  );
}