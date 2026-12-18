"use client";

import { useEffect, useRef } from "react";

export default function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const low =
      reduce || window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;

    document.documentElement.dataset.perf = low ? "low" : "high";
    if (low) return;

    // cursor glow (no React state, just a transform)
    const glow = glowRef.current;
    let raf = 0;
    let mx = 0;
    let my = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (glow) {
          glow.style.opacity = "1";
          glow.style.transform = `translate3d(${mx - 250}px, ${my - 250}px, 0)`;
        }
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    // particles
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    let frame = 0;
    let tick = 0;
    let running = true;

    let w = window.innerWidth;
    let h = window.innerHeight;
    if (canvas) {
      canvas.width = w;
      canvas.height = h;
    }

    const particles = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      r: Math.random() * 1.6 + 0.6,
      c: Math.random() > 0.5 ? "rgba(34,211,238,0.45)" : "rgba(168,85,247,0.45)",
    }));

    const render = () => {
      frame = requestAnimationFrame(render);
      tick++;
      if (tick % 2 || !running || !ctx) return; // about 30 fps
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.c;
        ctx.fill();
      }
    };
    if (ctx) frame = requestAnimationFrame(render);

    const onVisibility = () => {
      running = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let resizeT: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => {
        w = window.innerWidth;
        h = window.innerHeight;
        if (canvas) {
          canvas.width = w;
          canvas.height = h;
        }
      }, 200);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frame);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimeout(resizeT);
    };
  }, []);

  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundColor: "#030407",
          backgroundImage: `
            radial-gradient(circle at 12% 18%, rgba(34, 211, 238, 0.10) 0%, transparent 40%),
            radial-gradient(circle at 88% 22%, rgba(168, 85, 247, 0.10) 0%, transparent 45%),
            radial-gradient(circle at 50% 80%, rgba(244, 63, 94, 0.07) 0%, transparent 50%),
            linear-gradient(180deg, #030407 0%, #060913 50%, #020305 100%)
          `,
        }}
      />

      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-60" />

      <div
        ref={glowRef}
        className="pointer-events-none fixed left-0 top-0 z-[1] hidden h-[500px] w-[500px] opacity-0 transition-opacity duration-500 md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.07) 0%, rgba(168,85,247,0.04) 35%, transparent 70%)",
          willChange: "transform",
        }}
      />
    </>
  );
}