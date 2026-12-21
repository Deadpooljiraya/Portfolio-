"use client";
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
        "relative flex gap-0 overflow-hidden rounded-full border border-white/10 bg-[rgba(5, 9, 16,0.85)] p-1 shadow-[0_8px_30px_-10px_rgba(140, 255, 46,0.35)]",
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
              "nav-drop group relative overflow-hidden rounded-full px-6 py-2",
              itemClassName
            )}
          >
            <span
              className={cn(
                "relative z-10 font-medium transition-colors duration-500 group-hover:text-black",
                active ? "text-cyan-300" : "text-neutral-300"
              )}
            >
              {item.name}
            </span>
            <span className="absolute inset-0 translate-y-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-transform duration-300 ease-out group-hover:translate-y-0" />
            {active && (
              <span className="absolute bottom-0.5 left-1/2 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_8px_#8cff2e]" />
            )}
          </a>
        );
      })}
    </nav>
  );
};