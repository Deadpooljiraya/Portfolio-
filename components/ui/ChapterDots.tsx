"use client";

import { useEffect, useState } from "react";

export default function ChapterDots({
  chapters,
}: {
  chapters: { id: string; label: string }[];
}) {
  const [active, setActive] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) setActive(en.target.id.replace("chapter-", ""));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    chapters.forEach((c) => {
      const el = document.getElementById(`chapter-${c.id}`);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <nav
      aria-label="Chapters"
      className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex"
    >
      {chapters.map((c) => {
        const on = active === c.id;
        return (
          <a
            key={c.id}
            href={`#chapter-${c.id}`}
            aria-label={c.label}
            className="group flex items-center gap-2"
          >
            <span className="pointer-events-none rounded-full bg-black/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white opacity-0 transition-opacity group-hover:opacity-100">
              {c.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                on
                  ? "h-6 w-1.5 bg-gradient-to-b from-cyan-400 to-violet-500"
                  : "h-1.5 w-1.5 bg-white/30 group-hover:bg-white/70"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}