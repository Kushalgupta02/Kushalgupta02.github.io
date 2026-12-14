"use client";

import { Award, Trophy, Medal, Sparkles, CheckCircle2, ExternalLink } from "lucide-react";
import { achievementsList } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

const categoryIcon = {
  Certification: Award,
  Competition: Trophy,
  Hackathon: Medal,
  Academic: Sparkles,
};

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Credentials & Recognition"
            title="Certifications & Achievements"
            description="Competitive programming milestones, hackathon qualifications, industry certifications, and simulations."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievementsList.map((item) => {
            const Icon = categoryIcon[item.category] || Award;
            return (
              <div
                key={item.title}
                className="min-w-0 p-6 rounded-2xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon size={16} />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-neutral-900 text-neutral-400 border border-white/5">
                      {item.year}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-white tracking-tight mt-0.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 mt-1">
                      {item.issuer}
                    </p>
                  </div>

                  <p className="text-xs text-neutral-400 font-light leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2 text-[11px] font-mono text-neutral-500">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-cyan-400" />
                    <span>Verified</span>
                  </span>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <span>View Repo</span>
                      <ExternalLink size={11} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
