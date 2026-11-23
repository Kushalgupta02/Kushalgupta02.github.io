"use client";

import { motion } from "framer-motion";
import { Award, Trophy, Medal, Sparkles, CheckCircle2 } from "lucide-react";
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
            title="Honours & Certifications"
            description="Verified certifications, competitive coding rankings, and hackathon milestones."
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {achievementsList.map((item) => {
            const Icon = categoryIcon[item.category] || Award;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-4 flex flex-col justify-between group"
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

                <div className="pt-2 border-t border-white/5 flex items-center gap-1.5 text-[11px] font-mono text-neutral-500">
                  <CheckCircle2 size={12} className="text-cyan-400" />
                  <span>Credential Verified</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
