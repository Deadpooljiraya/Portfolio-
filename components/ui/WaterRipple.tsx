"use client";

import { useEffect } from "react";

export default function WaterRipple() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const low = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
    const MAX = low ? 3 : 6;
    let active = 0;

    const onDown = (e: PointerEvent) => {
      if (active >= MAX) return;
      active++;

      const wrap = document.createElement("div");
      wrap.className = "water-ripple";
      wrap.style.left = `${e.clientX}px`;
      wrap.style.top = `${e.clientY}px`;

      const drop = document.createElement("span");
      drop.className = "water-drop";
      wrap.appendChild(drop);

      const rings = low ? ["r1"] : ["r1", "r2", "r3"];
      rings.forEach((r) => {
        const ring = document.createElement("span");
        ring.className = `water-ring ${r}`;
        wrap.appendChild(ring);
      });

      document.body.appendChild(wrap);
      setTimeout(() => {
        wrap.remove();
        active--;
      }, 1700);
    };

    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}