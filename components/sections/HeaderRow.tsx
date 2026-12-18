"use client";

import React, { useState, useEffect } from "react";
import { Wifi } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";
import { FlagWave } from "@/components/ui/FlagWave";

export default function HeaderRow() {
  const elapsed = useDynamicExperience();
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:h-[120px]">
      {/* Title Block */}
      <GlassCard containerClassName="md:col-span-2 rounded-3xl" className="flex flex-col justify-center">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
          <span className="text-xs font-medium text-emerald-500 uppercase tracking-wider">
            System Online
          </span>
        </div>
        <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">
            <FlagWave text="Senthil" className="text-neutral-500" />{" "}
            <FlagWave text="Manimegalaiii" className="text-white" startIndex={7} />
          </h1>
        <p className="text-[11px] font-mono text-cyan-400/80 mt-1">
          AI Automation Engineer • TCS / Landmark Group UAE
        </p>
      </GlassCard>

      {/* Time Block */}
      <GlassCard
        containerClassName="md:col-span-1 rounded-3xl"
        className="flex flex-col justify-center items-center"
      >
        <div className="font-mono text-sm tracking-widest text-neutral-300">
          {time || "00:00:00"} IST
        </div>
        <span className="text-[10px] text-neutral-500 uppercase mt-1 tracking-wider">
          Local Time
        </span>
      </GlassCard>

      {/* Availability Block */}
      <GlassCard
        containerClassName="md:col-span-1 rounded-3xl bg-neutral-100 text-black border-none hover:bg-white"
        className="flex flex-col justify-center items-start text-black"
        interactive={false}
      >
        <div className="flex items-center justify-between w-full">
          <span className="font-semibold tracking-tight text-neutral-900">Available</span>
          <Wifi className="h-4 w-4 text-neutral-800 animate-pulse" />
        </div>
        <div className="text-xs text-neutral-600 mt-1">Accepting AI Engineer roles.</div>
        <div className="text-[10px] font-mono text-neutral-500 mt-1">
          {elapsed.years}+ Years Continuous Service
        </div>
      </GlassCard>
    </div>
  );
}