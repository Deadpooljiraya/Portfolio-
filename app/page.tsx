import CinematicBackground from "@/components/background/CinematicBackground";
import AuroraLights from "@/components/ui/AuroraLights";
import Navbar from "@/components/ui/Navbar";
import Reveal from "@/components/ui/Reveal";
import ScrollProgress from "@/components/ui/ScrollProgress";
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
    <main className="relative min-h-screen text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      <CinematicBackground />
      <AuroraLights />
      <ScrollProgress />

      <div className="relative z-40">
        <Navbar />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-col gap-6 px-4 pb-4 pt-2 md:px-8 md:pb-8 xl:px-12">
        <Reveal direction="down">
          <HeaderRow />
        </Reveal>

        <Reveal direction="up" delay={0.1}>
          <HeroRow />
        </Reveal>

        <Reveal direction="scale">
          <StatsRow />
        </Reveal>

        <Reveal direction="left">
          <VisualsRow />
        </Reveal>

        <Reveal direction="up">
          <PillarsRow />
        </Reveal>

        <Reveal direction="right">
          <ProjectsSection />
        </Reveal>

        <Reveal direction="up">
          <InteractiveLab />
        </Reveal>

        <Reveal direction="left">
          <SkillsSection />
        </Reveal>

        <Reveal direction="up">
          <ExperienceSection />
        </Reveal>

        <Reveal direction="right">
          <RoadmapSection />
        </Reveal>

        <Reveal direction="scale">
          <ContactSection />
        </Reveal>
      </div>

      <div className="relative z-10">
        <Reveal direction="up">
          <Footer />
        </Reveal>
      </div>
    </main>
  );
}