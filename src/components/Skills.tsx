"use client";

import { Brain, Code, Wrench, Sparkles, Server, Database, Shield } from "lucide-react";
import { skillGroups } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

const categoryIconMap: Record<string, typeof Brain> = {
  Brain,
  Code,
  Wrench,
  Server,
  Database,
  Shield,
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Technical Competencies"
            title="Skills & Technologies"
            description="Production technologies across backend APIs, relational databases, full-stack frameworks, DevOps, and applied AI."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => {
            const IconComponent = categoryIconMap[group.iconName] || Code;
            return (
              <div
                key={group.title}
                className="min-w-0 p-6 rounded-2xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-5 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                    <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                      <IconComponent size={18} />
                    </div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-default ${
                          skill.highlight
                            ? "bg-neutral-900 text-cyan-300 border border-cyan-500/30 shadow-sm shadow-cyan-500/5 hover:border-cyan-400"
                            : "bg-neutral-900/60 text-neutral-400 border border-white/5 hover:border-white/20 hover:text-neutral-200"
                        }`}
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 text-[11px] font-mono text-neutral-500 flex items-center gap-1.5">
                  <Sparkles size={11} className="text-cyan-400" />
                  <span>Applied in projects &amp; engineering work</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
