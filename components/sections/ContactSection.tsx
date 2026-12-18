"use client";

import React from "react";
import { Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

const contacts = [
  {
    icon: Mail,
    label: "Email Address",
    value: "prathebala@gmail.com",
    href: "mailto:prathebala@gmail.com",
    color: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
  },
  {
    icon: Phone,
    label: "Phone / WhatsApp",
    value: "+91-8675458173",
    href: "tel:+918675458173",
    color: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
  },
  {
    icon: Linkedin,
    label: "LinkedIn Profile",
    value: "linkedin.com/in/prathebala057",
    href: "https://www.linkedin.com/in/prathebala057",
    color: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Chennai, India",
    href: null,
    color: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="mx-auto w-full max-w-5xl space-y-6">
      <div className="space-y-2 text-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-rose-400">
          CHAPTER 05 // INITIALIZE CONTACT
        </span>
        <h2 className="text-3xl font-black text-white">Let’s Build Something Intelligent</h2>
        <p className="text-xs text-neutral-400">
          Open to Oracle Retail WMS/RMS Technical Lead, PL/SQL Developer, and Retail AI Engineer roles.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {contacts.map((c) => {
          const Icon = c.icon;
          const inner = (
            <>
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${c.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono text-[10px] uppercase text-neutral-400">{c.label}</div>
                <div className="truncate text-xs font-bold text-white font-mono">{c.value}</div>
              </div>
            </>
          );

          return c.href ? (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              whileHover={{ y: -3 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[rgba(12,16,28,0.72)] p-5 backdrop-blur-xl transition hover:border-rose-400/40 cursor-pointer"
            >
              {inner}
            </motion.a>
          ) : (
            <motion.div
              key={c.label}
              whileHover={{ y: -3 }}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[rgba(12,16,28,0.72)] p-5 backdrop-blur-xl transition"
            >
              {inner}
            </motion.div>
          );
        })}
      </div>

      <GlassCard containerClassName="rounded-3xl" className="space-y-4 text-center p-8">
        <h3 className="text-lg font-bold text-white">
          Looking for a proven Retail Tech Leader who understands both enterprise stability and emerging AI?
        </h3>
        <p className="mx-auto max-w-xl text-xs text-neutral-400">
          I bring 8+ years of high-volume retail supply chain experience at TCS (13 warehouses, 99% SLA) 
          coupled with ongoing hands-on engineering in vector search, RAG pipelines, and intelligent automation.
        </p>
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href="mailto:prathebala@gmail.com?subject=Enterprise%20Opportunity%20Discussion%20with%20Pratheepa"
          className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-400 via-amber-300 to-violet-400 px-7 py-3.5 text-xs font-extrabold text-black shadow-xl shadow-rose-500/20"
        >
          <Send className="h-4 w-4" />
          <span>Send Direct Message</span>
        </motion.a>
      </GlassCard>
    </section>
  );
}