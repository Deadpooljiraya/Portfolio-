"use client";

import React from "react";

export default function AuroraLights() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[1] overflow-hidden">
      <div
        className="aurora-blob animate-aurora-a -left-[12%] top-[2%] h-[850px] w-[850px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 210, 255, 0.28) 0%, rgba(0, 112, 243, 0.16) 40%, transparent 70%)",
          filter: "blur(90px)",
        }}
      />
      <div
        className="aurora-blob animate-aurora-b -right-[12%] top-[22%] h-[900px] w-[900px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 255, 136, 0.25) 0%, rgba(5, 150, 105, 0.14) 40%, transparent 70%)",
          filter: "blur(95px)",
        }}
      />
      <div
        className="aurora-blob animate-aurora-c bottom-[-15%] left-[25%] h-[950px] w-[950px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 210, 255, 0.22) 0%, rgba(0, 255, 136, 0.14) 45%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
    </div>
  );
}