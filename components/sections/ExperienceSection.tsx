"use client";

import React from "react";
import { Download, Printer, MapPin, Mail, Phone, ExternalLink, CheckCircle2 } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import { useDynamicExperience } from "@/hooks/useDynamicExperience";

export default function ExperienceSection() {
  const elapsed = useDynamicExperience();

  const handleDownloadOriginalResume = () => {
    const link = document.createElement("a");
    link.href = "/Pratheepa_Balasubramaniam_Resume.pdf";
    link.download = "Pratheepa_Balasubramaniam_Resume.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00ff88]">
            CHAPTER 04 // PROFESSIONAL PROFILE
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-black text-white">
            Experience &amp; Verified Resume
          </h2>
        </div>

        {/* Action Buttons */}
        <div className="no-print flex flex-wrap items-center gap-3">
          <button
            onClick={handleDownloadOriginalResume}
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00d2ff] via-[#0070f3] to-[#00ff88] px-5 py-2.5 text-xs font-extrabold text-black shadow-lg shadow-[#00ff88]/20 transition hover:opacity-95"
          >
            <Download className="h-4 w-4" />
            <span>Download Original Resume (PDF)</span>
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-xs font-bold text-neutral-300 transition"
          >
            <Printer className="h-4 w-4" />
            <span>Print View</span>
          </button>
        </div>
      </div>

      <GlassCard containerClassName="rounded-[2.5rem]" className="space-y-8 p-8 sm:p-12">
        {/* Header */}
        <div className="space-y-3 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Pratheepa Balasubramaniam
              </h3>
              <p className="text-sm font-semibold text-[#00d2ff] mt-1 font-mono">
                SQL &bull; PL/SQL &bull; Oracle Forms 12c &bull; ORWMS &bull; Team Leadership &bull; Retail AI
              </p>
            </div>
            <div className="text-right text-xs font-mono text-neutral-400 space-y-1">
              <div className="flex items-center gap-1.5 justify-end">
                <MapPin className="w-3.5 h-3.5 text-[#00d2ff]" />
                <span>Chennai, India</span>
              </div>
              <div className="flex items-center gap-1.5 justify-end">
                <Phone className="w-3.5 h-3.5 text-[#00ff88]" />
                <span>+91-8675458173</span>
              </div>
              <div className="flex items-center gap-1.5 justify-end">
                <Mail className="w-3.5 h-3.5 text-[#38bdf8]" />
                <span>prathebala@gmail.com</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://www.linkedin.com/in/prathebala057"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[#00ff88] underline font-mono hover:text-white"
            >
              <span>linkedin.com/in/prathebala057</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Summary */}
        <div className="space-y-2">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
            Summary
          </h4>
          <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
            Accomplished PL/SQL Developer with a proven track record at <strong>Tata Consultancy Services (TCS)</strong>, 
            specializing in Oracle Retail Warehouse Management System (ORWMS) and effective team leadership. Successfully led a 
            team of 13 in optimizing ticket management processes, resulting in improved operational efficiency and a 40% reduction 
            in ticket resolution times. Demonstrated expertise in PL/SQL, SQL, Oracle Forms Developer 12c, and analytical problem-solving, 
            delivering high-quality solutions across 13 Middle East warehouses while enhancing data integrity and batch automation. 
            Actively engineering autonomous Retail AI, vector search, and RAG retrieval pipelines.
          </p>
        </div>

        {/* Key Achievements Grid */}
        <div className="space-y-3">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00ff88]">
            Key Verified Achievements
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-black/40 border border-[#00d2ff]/20 space-y-1">
              <div className="flex items-center gap-2 text-[#00d2ff] text-xs font-bold font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" /> 50 Change Requests
              </div>
              <p className="text-xs text-neutral-400">
                Successfully deployed 50 CRs using Oracle Forms and PL/SQL procedures in 1 year.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-[#00ff88]/20 space-y-1">
              <div className="flex items-center gap-2 text-[#00ff88] text-xs font-bold font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#00d2ff]" /> 15 Batch Jobs Automated
              </div>
              <p className="text-xs text-neutral-400">
                Automated 15 PL/SQL jobs at fixed frequencies, reducing ticket volume by 25% in 6 months.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-black/40 border border-[#00d2ff]/20 space-y-1">
              <div className="flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-[#00d2ff] to-[#00ff88] text-xs font-bold font-mono">
                <CheckCircle2 className="w-4 h-4 text-[#00ff88]" /> 40% Faster Resolution
              </div>
              <p className="text-xs text-neutral-400">
                Led a team of 13, reducing ticket resolution time by 40% in six months.
              </p>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
            Experience
          </h4>

          {/* Role 1 */}
          <div className="space-y-2 border-l-2 border-[#00ff88]/40 py-1 pl-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-sm font-bold text-white">
                PLSQL Developer &bull; Tata Consultancy Services
              </strong>
              <span className="font-mono text-xs text-[#00ff88]">
                July 2020 &ndash; Present
              </span>
            </div>
            <div className="text-xs text-neutral-400 font-mono">Chennai, India</div>
            <ul className="list-inside list-disc space-y-1.5 pt-2 text-xs leading-relaxed text-neutral-300">
              <li>Customized Oracle Forms to align with business specifications.</li>
              <li>Created and maintained database objects including tables, views, indexes, and triggers to ensure data integrity and efficiency.</li>
              <li>Developed robust error-handling mechanisms across all retail integration routines.</li>
              <li>Proficient with implementing joins, subqueries, aggregate functions, loops, and conditional statements using PL/SQL.</li>
              <li>Performed debugging of existing PL/SQL code as part of bug fixing activities and query performance improvement.</li>
              <li>Developed stored procedures, functions, and packages using PL/SQL to support application development needs.</li>
              <li>Resolved customer issues by establishing workarounds and defect fixes.</li>
              <li>Automated routine database tasks through scripting, reducing manual intervention and improving productivity.</li>
            </ul>
          </div>

          {/* Role 2 */}
          <div className="space-y-2 border-l-2 border-[#00d2ff]/40 py-1 pl-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="text-sm font-bold text-white">
                Oracle WMS Executive &bull; Tata Consultancy Services
              </strong>
              <span className="font-mono text-xs text-[#00d2ff]">
                June 2017 &ndash; June 2020
              </span>
            </div>
            <div className="text-xs text-neutral-400 font-mono">Major Retail Projects, UAE &amp; Middle East</div>
            <ul className="list-inside list-disc space-y-1.5 pt-2 text-xs leading-relaxed text-neutral-300">
              <li>Collaborated on three different Major Retail projects of UAE.</li>
              <li>Worked closely with customers in resolving critical operational challenges, reducing business disruption.</li>
              <li>Addressed and resolved client-reported issues in the WMS for a project spanning 13 warehouses operating across multiple territories in Middle East, improving system stability and smooth end to end supply chain operations (from receiving to shipping) along with e-Commerce processes.</li>
              <li>Managed ticket lifecycles using ServiceNow and ManageEngine.</li>
              <li>Prepared all necessary test cases and other supporting documents, ensuring seamless implementation of CRs.</li>
            </ul>
          </div>
        </div>

        {/* Education & Details */}
        <div className="grid gap-6 pt-2 sm:grid-cols-2 border-t border-white/10">
          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00d2ff]">
              Education
            </h4>
            <div className="text-xs text-neutral-300">
              <p className="font-bold text-white">Bachelor of Engineering (Electronics and Instrumentation)</p>
              <p className="text-neutral-400">Bannari Amman Institute of Technology, Tamil Nadu (March 2017)</p>
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-[#00ff88]">
              Languages
            </h4>
            <p className="text-xs text-neutral-300 font-mono">
              &bull; Tamil (Native) &nbsp;&bull; English (Proficient) &nbsp;&bull; Hindi (Intermediate)
            </p>
          </div>
        </div>
      </GlassCard>
    </section>
  );
}