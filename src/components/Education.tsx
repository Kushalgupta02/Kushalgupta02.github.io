"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin, Award, CheckCircle2 } from "lucide-react";
import { educationList } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32 relative bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Academic Foundation"
            title="Education"
            description="Formal training in Computer Science, Artificial Intelligence, and Mathematics."
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {educationList.map((edu) => (
            <div
              key={edu.institution}
              className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-5 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform shrink-0">
                    <GraduationCap size={22} />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-neutral-900 text-neutral-300 border border-white/5">
                    {edu.period}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-semibold text-cyan-400 font-mono">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-neutral-500 flex items-center gap-1 pt-0.5">
                    <MapPin size={12} />
                    {edu.location}
                  </p>
                </div>

                {edu.grade && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono font-semibold text-cyan-300">
                    <Award size={14} className="text-cyan-400" />
                    <span>{edu.grade}</span>
                  </div>
                )}

                {edu.highlights && (
                  <ul className="space-y-2 pt-2 border-t border-white/5">
                    {edu.highlights.map((h, hIdx) => (
                      <li
                        key={hIdx}
                        className="flex items-start gap-2 text-xs text-neutral-400 font-light leading-relaxed"
                      >
                        <CheckCircle2
                          size={13}
                          className="text-cyan-400/80 shrink-0 mt-0.5"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
