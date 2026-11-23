"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2, Terminal } from "lucide-react";
import { experiences } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Work Experience"
            title="Professional Experience"
            description="Proven track record in deploying deep learning models into functional web interfaces."
          />
        </div>

        <div className="relative space-y-8">
          {/* Vertical decorative circuit line */}
          <div className="hidden md:block absolute left-8 top-6 bottom-6 w-px bg-gradient-to-b from-cyan-500/50 via-blue-500/20 to-transparent" />

          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="relative md:pl-20 group"
            >
              {/* Timeline Indicator Node */}
              <div className="hidden md:flex absolute left-5 top-8 -translate-x-1/2 w-7 h-7 rounded-full bg-neutral-950 border-2 border-cyan-400 items-center justify-center shadow-lg shadow-cyan-500/30 z-10">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              </div>

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-2xl glass-card border border-white/5 group-hover:border-cyan-500/30 transition-all duration-300 space-y-6">
                {/* Header Information */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                        <Briefcase size={18} />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-white tracking-tight">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-cyan-400 font-mono">
                          {exp.organization}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-neutral-400">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900 border border-white/5">
                      <Calendar size={13} className="text-cyan-400" />
                      {exp.period}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Role Summary */}
                <p className="text-sm text-neutral-300 font-light italic">
                  &ldquo;{exp.summary}&rdquo;
                </p>

                {/* Detailed Contribution Bullets */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-2">
                    <Terminal size={12} className="text-cyan-400" />
                    Key Engineering Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {exp.contributions.map((contribution, cIdx) => (
                      <li
                        key={cIdx}
                        className="flex items-start gap-3 text-xs sm:text-sm text-neutral-300 font-light leading-relaxed"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-cyan-400 shrink-0 mt-0.5"
                        />
                        <span>{contribution}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Tags */}
                <div className="pt-2 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[11px] font-mono text-neutral-500 mr-2">
                    Environment:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-900/90 text-neutral-300 border border-white/5 group-hover:border-cyan-500/20 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
