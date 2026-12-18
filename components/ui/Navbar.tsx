"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Compass, Cpu, FlaskConical, Layers, FileText, Send, Sparkles } from "lucide-react";

const NAV_ITEMS = [
  { id: "overview", label: "Overview", icon: Compass },
  { id: "projects", label: "Systems & AI", icon: Cpu },
  { id: "lab", label: "Neural Lab", icon: FlaskConical },
  { id: "roadmap", label: "Progression", icon: Layers },
  { id: "resume", label: "Resume", icon: FileText },
  { id: "contact", label: "Contact", icon: Send },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveTab(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveTab(id);
    if (id === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center gap-1.5 p-1.5 rounded-full border border-white/10 bg-[rgba(6,12,24,0.85)] backdrop-blur-2xl shadow-[0_15px_35px_-10px_rgba(0,0,0,0.8)]">
        {/* Brand Badge */}
        <button
          onClick={() => scrollTo("overview")}
          className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full hover:bg-white/5 transition"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#00d2ff] via-[#0070f3] to-[#00ff88] flex items-center justify-center p-[1px]">
            <div className="w-full h-full bg-black rounded-full flex items-center justify-center font-bold text-[11px] text-[#00ff88]">
              PB
            </div>
          </div>
          <span className="hidden md:inline font-bold text-xs tracking-wider text-white">
            PRATHEEPA
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff88] animate-pulse" />
        </button>

        <div className="h-4 w-[1px] bg-white/10 mx-1 hidden sm:block" />

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                  isActive ? "text-[#00ff88]" : "text-neutral-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#00d2ff]/20 via-[#0070f3]/20 to-[#00ff88]/20 border border-[#00ff88]/40 shadow-[0_0_15px_rgba(0,255,136,0.3)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10 hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Hire Me CTA */}
        <motion.a
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          href="mailto:prathebala@gmail.com"
          className="ml-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-[#00ff88]/25"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden md:inline">Hire</span>
        </motion.a>
      </nav>
    </header>
  );
}