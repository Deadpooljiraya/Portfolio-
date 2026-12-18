"use client";

import React, { useEffect, useRef, useState } from "react";

export default function CinematicBackground() {
  const [cursor, setCursor] = useState({ x: -1000, y: -1000 });
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => setCursor({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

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

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.8 + 0.6,
      // Alternating Neon Green and Electric Blue particles
      color: Math.random() > 0.5 ? "rgba(0, 255, 136, " : "rgba(0, 210, 255, ",
    }));

    let frameId = 0;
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
      frameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      {/* Bioluminescent Cyber Blue & Neon Green Base Lighting */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundColor: "#020408",
          backgroundImage: `
            radial-gradient(circle at 10% 15%, rgba(0, 210, 255, 0.12) 0%, transparent 42%),
            radial-gradient(circle at 90% 20%, rgba(0, 255, 136, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 50% 85%, rgba(0, 112, 243, 0.10) 0%, transparent 50%),
            linear-gradient(180deg, #020408 0%, #050b16 50%, #020408 100%)
          `,
        }}
      />

      {/* Floating Particles Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-60" />

      {/* Ambient Mouse Cursor Spotlight in Cyan-Blue & Lime-Green */}
      <div
        className="pointer-events-none fixed z-[1]"
        style={{
          left: cursor.x,
          top: cursor.y,
          width: 650,
          height: 650,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(0, 210, 255, 0.08) 0%, rgba(0, 255, 136, 0.05) 35%, transparent 70%)",
        }}
      />

      {/* Organic Noise Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-[2] opacity-[0.035]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Cyber Grid */}
      <div
        className="pointer-events-none fixed inset-0 z-[2] opacity-15"
        style={{
          backgroundSize: "64px 64px",
          backgroundImage:
            "linear-gradient(to right, rgba(0, 210, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 255, 136, 0.05) 1px, transparent 1px)",
          maskImage: "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, transparent 75%)",
        }}
      />

      {/* Scanline */}
      <div
        className="pointer-events-none fixed inset-0 z-[3] opacity-25"
        style={{
          background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.35) 51%)",
          backgroundSize: "100% 4px",
        }}
      />
    </>
  );
}