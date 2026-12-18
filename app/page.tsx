import CinematicBackground from "@/components/background/CinematicBackground";
import AuroraLights from "@/components/ui/AuroraLights";
import Navbar from "@/components/ui/Navbar";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Chapter from "@/components/ui/Chapter";
import ChapterDots from "@/components/ui/ChapterDots";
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
import WaterRipple from "@/components/ui/WaterRipple";

const CHAPTERS = [
  { id: "intro", label: "Intro" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "lab", label: "Lab" },
  { id: "experience", label: "Experience" },
  { id: "roadmap", label: "Roadmap" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const total = CHAPTERS.length;

  return (
    <main className="relative min-h-screen overflow-x-clip text-white selection:bg-cyan-500/30 selection:text-cyan-200">
      <CinematicBackground />
      <AuroraLights />
      <ScrollProgress />
      <WaterRipple />
      <ChapterDots chapters={CHAPTERS} />

      <div className="sticky top-0 z-40">
        <Navbar />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1680px] flex-col gap-16 px-4 pb-8 pt-2 md:gap-24 md:px-8 xl:px-12">
        <Chapter id="intro" index={0} total={total} label="Intro" variant="none" marker={false}>
          <HeaderRow />
          <HeroRow />
          <StatsRow />
        </Chapter>

        <Chapter id="about" index={1} total={total} label="About" variant="curtain">
          <VisualsRow />
          <PillarsRow />
        </Chapter>

        <Chapter id="projects" index={2} total={total} label="Projects" variant="rise3d">
          <ProjectsSection />
        </Chapter>

        <Chapter id="lab" index={3} total={total} label="Lab" variant="zoom">
          <InteractiveLab />
        </Chapter>

        <Chapter id="experience" index={4} total={total} label="Experience" variant="slide">
          <SkillsSection />
          <ExperienceSection />
        </Chapter>

        <Chapter id="roadmap" index={5} total={total} label="Roadmap" variant="tilt">
          <RoadmapSection />
        </Chapter>

        <Chapter id="contact" index={6} total={total} label="Contact" variant="rise" exit={false}>
          <ContactSection />
        </Chapter>
      </div>

      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}