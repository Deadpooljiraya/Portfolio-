"use client";

import { Download, Eye } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import TimelineGlass, { type TimelineItem } from "@/components/ui/TimelineGlass";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";
import { asset } from "@/lib/paths";

const timeline: TimelineItem[] = [
  {
    period: "2016 – 2019",
    tag: "Education",
    title: "BE Mechanical Engineering",
    subtitle: "Parishutham Institute of Technology and Science",
  },
  {
    period: "Nov 2021",
    tag: "Career",
    title: "Joined Tata Consultancy Services as System Engineer",
    subtitle: "Client: Landmark Group (LMG), UAE",
    points: [
      "Provided L2 production support for high-volume retail systems including SIM, Sahla and RFID.",
      "Performed Root Cause Analysis (RCA) and resolved critical production incidents.",
    ],
  },
  {
    period: "Nov 2021 – Present",
    tag: "Automation",
    title: "Retail System Support & Optimization (SIM, Sahla, RFID, WMS)",
    subtitle: "Enterprise Application Support & Automation",
    points: [
      "Developed and optimized SQL queries, improving data processing performance by 60%.",
      "Automated user provisioning workflows, reducing manual effort by 98% while maintaining 99.8% SLA compliance.",
      "Built PL/SQL batch processes using cursors and scheduled jobs with proper exception handling.",
      "Collaborated with cross-functional teams to deliver automation and operational improvements.",
    ],
    tech: ["Oracle SQL", "PL/SQL", "Oracle Enterprise Manager", "Toad", "OBIEE"],
  },
  {
    period: "Recognition",
    tag: "Achievement",
    title: "Top 60 – India Innovation Challenge (IIM Bangalore)",
    subtitle: "Client appreciation for maintaining 99.8% SLA through automation and database improvements",
  },
  {
    period: "Ongoing",
    tag: "In progress",
    title: "AI Chatbot Development – L1 Support",
    subtitle: "Landmark Group (LMG), UAE",
    points: [
      "Developing an L1 AI support chatbot to automate enterprise support workflows.",
      "Designed intent-based ticket handling workflow for issue classification and resolution suggestions.",
    ],
    tech: ["Python", "Flask", "REST APIs", "React", "Oracle SQL", "JSON", "Git", "LLM"],
  },
];

export default function ExperienceSection() {
  const elapsed = useDynamicExperience();

  return (
    <section id="resume" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/5 pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
            CHAPTER 04 // PROFESSIONAL PROFILE
          </span>
          <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
            Experience & Verified Resume
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={asset("/Senthil-Somasundaram-Resume.pdf")}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/10"
          >
            <Eye className="h-4 w-4" />
            <span>View Resume</span>
          </a>
          <a
            href={asset("/Senthil-Somasundaram-Resume.pdf")}
            download="Senthil-Somasundaram-Resume.pdf"
            className="animate-glow flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-2.5 text-xs font-extrabold text-black"
          >
            <Download className="h-4 w-4" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      <GlassCard containerClassName="rounded-[2rem]" className="space-y-3" tilt={2}>
        <h3 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
          Senthil – Python Developer & AI Automation Engineer
        </h3>
        <p className="text-sm font-semibold text-cyan-400">
          Python Developer | AI Automation Engineer | Generative AI
        </p>
        <p className="max-w-4xl text-xs leading-relaxed text-gray-300 sm:text-sm">
          Python Developer with <strong className="text-white">{elapsed.years}+ years</strong> of
          experience in enterprise application support and automation at{" "}
          <strong>Tata Consultancy Services</strong>. Currently developing AI-powered enterprise
          support solutions using Python, Flask, REST APIs and LLM-based chatbot technologies, with
          a growing focus on Generative AI applications.
        </p>
      </GlassCard>

      <TimelineGlass items={timeline} />

      <div className="grid gap-4 sm:grid-cols-2">
        <GlassCard containerClassName="rounded-3xl" className="space-y-2">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            Certifications
          </h4>
          <p className="text-xs leading-relaxed text-gray-300">
            ITIL Certification, Advanced PL/SQL, Java (Coding Blocks), Spring Boot.
          </p>
        </GlassCard>
        <GlassCard containerClassName="rounded-3xl" className="space-y-2">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            Technical Skills
          </h4>
          <p className="text-xs leading-relaxed text-gray-300">
            Python, Java, JavaScript · Flask, FastAPI, REST APIs, Spring Boot, React · LLM Chatbots,
            Basic RAG, Prompt Engineering · Oracle SQL, PL/SQL, MySQL
          </p>
        </GlassCard>
      </div>
    </section>
  );
}