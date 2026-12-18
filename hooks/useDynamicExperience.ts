"use client";

import { useEffect, useState } from "react";
import { JOIN_DATE } from "@/lib/data";

export function useDynamicExperience() {
  const [elapsed, setElapsed] = useState({ days: 0, months: 0, years: "0.0" });

  useEffect(() => {
    const calculate = () => {
      const diffMs = Date.now() - JOIN_DATE.getTime();
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      setElapsed({
        days: totalDays,
        months: Math.floor(totalDays / 30.4375),
        years: (totalDays / 365.25).toFixed(1),
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000 * 60 * 60);
    return () => clearInterval(interval);
  }, []);

  return elapsed;
}