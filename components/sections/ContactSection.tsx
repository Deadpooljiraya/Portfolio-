"use client";

import { Briefcase, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

const GITHUB_URL = "https://github.com/Deadpooljiraya";
const LINKEDIN_URL = "https://www.linkedin.com/in/senthil-somasundaram-06b02120a";
const NAUKRI_URL = "https://www.naukri.com/mnjuser/profile"; // paste your public Naukri profile link here

const colorMap = {
  cyan: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
  violet: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
  emerald: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  amber: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
} as const;

const contacts = [
  {
    icon: Mail,
    label: "Email Address",
    value: "senthilmanimegalai7@gmail.com",
    href: "mailto:senthilmanimegalai7@gmail.com",
    color: "cyan" as const,
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "7397021775",
    href: null,
    color: "violet" as const,
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    value: "Connect on LinkedIn →",
    href: LINKEDIN_URL,
    color: "violet" as const,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/Deadpooljiraya →",
    href: GITHUB_URL,
    color: "emerald" as const,
  },
  {
    icon: Briefcase,
    label: "Naukri Profile",
    value: "View on Naukri →",
    href: NAUKRI_URL || null,
    color: "amber" as const,
    optional: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, India",
    href: null,
    color: "emerald" as const,
  },
].filter((c) => !("optional" in c && c.optional && !c.href));

export default function ContactSection() {
  return (
    <section id="contact" className="w-full space-y-6">
      <div className="space-y-2 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-400">
          CHAPTER 05 // INITIALIZE CONTACT
        </span>
        <h2 className="text-3xl font-black text-white sm:text-4xl">
          Let’s Build Something Intelligent
        </h2>
        <p className="text-xs text-gray-400">
          Open for AI Automation Engineer, Python Backend, and Enterprise Support Engineering roles.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {contacts.map((c) => {
          const Icon = c.icon;
          const card = (
            <GlassCard containerClassName="h-full rounded-2xl" className="flex items-center gap-4 p-5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${colorMap[c.color]}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-gray-500">{c.label}</div>
                <div className="truncate text-xs font-bold text-white">{c.value}</div>
              </div>
            </GlassCard>
          );

          return c.href ? (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              className="block"
            >
              {card}
            </a>
          ) : (
            <div key={c.label}>{card}</div>
          );
        })}
      </div>

      <GlassCard
        containerClassName="rounded-3xl bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/10"
        className="space-y-4 py-10 text-center"
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -left-16 top-0 h-64 w-64 rounded-full bg-cyan-500/25 blur-3xl"
          animate={{ x: [0, 80, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl"
          animate={{ x: [0, -80, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 space-y-4">
          <h3 className="text-lg font-bold text-white sm:text-xl">
            Ready for an engineer who understands both AI and production stability?
          </h3>
          <p className="mx-auto max-w-xl text-xs text-gray-400">
            I am actively interviewing with engineering teams building real-world automation,
            support intelligence, and production RAG pipelines.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href="mailto:senthilmanimegalai7@gmail.com?subject=Opportunity%20Discussion%20with%20Senthil"
            className="animate-glow inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 px-7 py-3.5 text-xs font-extrabold text-black"
          >
            <Send className="h-4 w-4" />
            <span>Send Direct Message</span>
          </motion.a>
        </div>
      </GlassCard>
    </section>
  );
}