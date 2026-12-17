"use client";

import { useState, useEffect } from "react";
import { JOIN_DATE } from "@/lib/data";

export function useDynamicExperience() {
  const [elapsed, setElapsed] = useState({ days: 0, months: 0, years: "0.0" });

  useEffect(() => {
    const calculate = () => {
      const diffMs = new Date().getTime() - JOIN_DATE.getTime();
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const totalMonths = Math.floor(totalDays / 30.4375);
      const totalYearsDecimal = (totalDays / 365.25).toFixed(1);

      setElapsed({
        days: totalDays,
        months: totalMonths,
        years: totalYearsDecimal,
      });
    };

    calculate();
    const interval = setInterval(calculate, 1000 * 60 * 60); // refresh every hour
    return () => clearInterval(interval);
  }, []);

  return elapsed;
}