"use client";

import React from "react";
import { cn } from "@/lib/utils";

type NavItem = { name: string; href: string };

interface NavProps {
  items: NavItem[];
  className?: string;
  itemClassName?: string;
  activeHref?: string;
}

export const SwipeMaskNav = ({ items, className, itemClassName, activeHref }: NavProps) => {
  return (
    <nav
      className={cn(
        "relative flex gap-0 overflow-hidden rounded-full border border-white/10 bg-[rgba(6,12,24,0.85)] p-1 backdrop-blur-2xl shadow-[0_8px_30px_-10px_rgba(0,255,136,0.35)]",
        className
      )}
    >
      <span aria-hidden className="nav-sheen" />
      {items.map((item, i) => {
        const active = activeHref === item.href;
        return (
          <a
            key={item.name}
            href={item.href}
            style={{ "--i": i } as React.CSSProperties}
            className={cn(
              "group relative overflow-hidden rounded-full px-5 py-2 transition-all",
              itemClassName
            )}
          >
            <span
              className={cn(
                "relative z-10 text-xs font-semibold tracking-wide transition-colors duration-300 group-hover:text-black",
                active ? "text-[#00ff88]" : "text-neutral-300"
              )}
            >
              {item.name}
            </span>
            <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] transition-transform duration-300 ease-out group-hover:translate-y-0" />
            {active && (
              <span className="absolute bottom-1 left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-[#00ff88] shadow-[0_0_8px_#00ff88]" />
            )}
          </a>
        );
      })}
    </nav>
  );
};

export default SwipeMaskNav;