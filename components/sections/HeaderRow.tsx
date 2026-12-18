"use client";

import { useEffect, useState } from "react";
import { Wifi } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";

export default function HeaderRow() {
  const elapsed = useDynamicExperience();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 md:h-[120px] md:grid-cols-4">
      <GlassCard containerClassName="md:col-span-2 rounded-3xl" className="flex flex-col justify-center">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
          <span className="text-xs font-medium uppercase tracking-wider text-emerald-500">
            System Online
          </span>
        </div>
        <h1 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">
          <span className="text-neutral-500">Praatheeepaa</span> Balasubramaniam
        </h1>
        <p className="mt-1 font-mono text-[11px] text-violet-400/80">
          Oracle WMS & Retail Systems Specialist | AI Learner
        </p>
      </GlassCard>

      <GlassCard
        containerClassName="md:col-span-1 rounded-3xl"
        className="flex flex-col items-center justify-center"
      >
        <div className="font-mono text-sm tracking-widest text-neutral-300">
          {time || "00:00:00"} IST
        </div>
        <span className="mt-1 text-[10px] uppercase tracking-wider text-neutral-500">Local Time</span>
      </GlassCard>

      <GlassCard
        containerClassName="md:col-span-1 rounded-3xl bg-neutral-100 text-black border-none"
        className="flex flex-col items-start justify-center"
        interactive={false}
      >
        <div className="flex w-full items-center justify-between">
          <span className="font-semibold tracking-tight text-neutral-900">Available</span>
          <Wifi className="h-4 w-4 animate-pulse text-neutral-800" />
        </div>
        <div className="mt-1 text-xs text-neutral-600">Open to AI/Retail Tech roles.</div>
        <div className="mt-1 font-mono text-[10px] text-neutral-500">
          {elapsed.years}+ Years in Retail Systems
        </div>
      </GlassCard>
    </div>
  );
}