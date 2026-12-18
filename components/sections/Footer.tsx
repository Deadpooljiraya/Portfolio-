"use client";

import { useDynamicExperience } from "@/hooks/useDynamicExperience";

export default function Footer() {
  useDynamicExperience();

  return (
    <footer className="relative mt-8 bg-[#020306]/90 py-8 text-xs text-gray-500">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-cyan-500/10 to-transparent" />

      <div className="relative mx-auto flex w-full max-w-[1680px] flex-col items-center justify-between gap-3 px-4 sm:flex-row md:px-8 xl:px-12">
        <div>© {new Date().getFullYear()} Pratheepa Balasubramaniam - All rights reserved.</div>
        <div className="font-mono text-[11px] text-gray-400">
          In Service Since: <strong className="text-cyan-300">Nov 2021</strong>
        </div>
      </div>
    </footer>
  );
}