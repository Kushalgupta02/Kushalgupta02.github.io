"use client";

import { BookOpen, CheckCircle2, FileText } from "lucide-react";
import { researchWork } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

export default function Research() {
  return (
    <section id="research" className="py-24 sm:py-32 relative bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <SectionHeader
          badge="Academic Publication"
          title="Research Work"
          description="Peer-reviewed conference research bridging hybrid deep learning with digital governance systems."
        />

        <div className="space-y-6">
          {researchWork.map((paper) => (
            <article
              key={paper.title}
              className="p-6 sm:p-8 rounded-3xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-6 group"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-white/5">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen size={22} />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        {paper.venue}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-neutral-900 text-neutral-300 border border-white/5 flex items-center gap-1">
                        <FileText size={11} className="text-cyan-400" />
                        {paper.type}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug pt-1">
                      {paper.title}
                    </h3>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-mono bg-neutral-900 text-neutral-300 border border-white/5 shrink-0 self-start">
                  {paper.year}
                </span>
              </div>

              <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                {paper.description}
              </p>

              <ul className="space-y-2">
                {paper.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-400 font-light leading-relaxed"
                  >
                    <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {paper.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-900 text-neutral-300 border border-white/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
