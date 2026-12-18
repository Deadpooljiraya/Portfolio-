"use client";

import React from "react";
import CinematicBackground from "@/components/background/CinematicBackground";
import WaterRipple from "@/components/ui/WaterRipple";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import AuroraLights from "@/components/ui/AuroraLights";
import GlowOrb from "@/components/ui/GlowOrb";
import Chapter from "@/components/ui/Chapter";
import HeaderRow from "@/components/sections/HeaderRow";
import HeroRow from "@/components/sections/HeroRow";
import StatsRow from "@/components/sections/StatsRow";
import VisualsRow from "@/components/sections/VisualsRow";
import PillarsRow from "@/components/sections/PillarsRow";
import ProjectsSection from "@/components/sections/ProjectsSection";
import InteractiveLab from "@/components/sections/InteractiveLab";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#020408] text-white selection:bg-[#00ff88]/30 selection:text-[#00ff88] overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      <AuroraLights />
      <WaterRipple />

      <GlowOrb color="blue" size={980} className="-top-44 -left-64 opacity-95" />
      <GlowOrb color="green" size={1040} className="top-1/4 -right-64 opacity-90" />
      <GlowOrb color="blue" size={920} className="top-2/3 -left-56 opacity-90" />
      <GlowOrb color="green" size={980} className="top-[85%] -right-56 opacity-88" />

      <CinematicBackground />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16 pt-24 pb-12 flex flex-col gap-12">
        <Chapter id="overview" index={0} total={5} label="SYSTEM ARCHITECTURE">
          <HeaderRow />
          <HeroRow />
        </Chapter>

        <Chapter id="telemetry" index={1} total={5} label="PRODUCTION INTELLIGENCE" variant="rise3d">
          <StatsRow />
          <VisualsRow />
          <PillarsRow />
        </Chapter>

        <Chapter id="projects" index={2} total={5} label="ENTERPRISE BUILDS & AI LAB" variant="slide">
          <ProjectsSection />
          <InteractiveLab />
        </Chapter>

        <Chapter id="arsenal" index={3} total={5} label="TECHNICAL ARSENAL & TIMELINE" variant="curtain">
          <SkillsSection />
          <ExperienceSection />
        </Chapter>

        <Chapter id="progression" index={4} total={5} label="AI ROADMAP & PROTOCOLS" variant="zoom">
          <RoadmapSection />
          <ContactSection />
        </Chapter>
      </div>

      <Footer />
    </main>
  );
}