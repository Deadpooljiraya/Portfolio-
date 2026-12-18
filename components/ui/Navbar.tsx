"use client";

import { useEffect, useState } from "react";
import { SwipeMaskNav } from "@/components/ui/SwipeMaskNav";

const NAV_LINKS = [
  { name: "Projects", href: "#projects" },
  { name: "Lab", href: "#lab" },
  { name: "Experience", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.href.slice(1));
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#030407]/90"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1680px] items-center justify-between px-4 md:px-8 xl:px-12">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="nav-drop group flex items-center gap-2.5"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-xl p-[1.5px] transition-transform group-hover:scale-105">
            <span className="logo-ring absolute -inset-1/2" />
            <span className="relative flex h-full w-full items-center justify-center rounded-[10px] bg-[#05070d] text-[11px] font-black text-cyan-300">
              SM
            </span>
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-white md:inline">
            Senthil Manimegalai
          </span>
        </button>

        <SwipeMaskNav
          items={NAV_LINKS}
          activeHref={active}
          itemClassName="px-3 py-1.5 text-xs sm:px-6 sm:py-2 sm:text-base"
        />
      </div>
    </header>
  );
}