"use client";

import {
  ExternalLink,
  Workflow,
  Sparkles,
  ArrowRight,
  GitBranch,
  Calendar,
} from "lucide-react";
import { projects, personalInfo } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { GithubIcon } from "./Icons";

export default function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const additionalProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-24 sm:py-32 relative bg-neutral-950/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Featured Engineering & Research"
            title="Projects"
            description="Production-oriented backend services, containerized full-stack applications, robotics path planners, and applied AI systems."
          />
        </div>

        {/* Featured Projects Deep-Dive Cards */}
        <div className="space-y-10">
          {featuredProjects.map((project) => (
            <div
              key={project.name}
              className="group relative rounded-3xl p-6 sm:p-10 glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-8"
            >
              {/* Header: Name, Category, Metrics */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400">
                      <Calendar size={12} className="text-cyan-400" />
                      {project.period}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {project.name}
                  </h3>
                  <p className="text-sm font-medium text-cyan-400 font-mono">
                    {project.tagline}
                  </p>
                </div>

                {/* Metrics Pill Grid */}
                <div className="flex flex-wrap gap-2.5 lg:justify-end">
                  {project.metrics.map((m, mIdx) => (
                    <div
                      key={mIdx}
                      className="px-4 py-2 rounded-xl bg-neutral-900/90 border border-white/5 space-y-0.5"
                    >
                      <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
                        {m.label}
                      </p>
                      <p className="text-base font-extrabold text-white font-mono group-hover:text-cyan-300 transition-colors">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Description & Problem/Solution Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 min-w-0 space-y-5">
                  <p className="text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-3 p-4 rounded-2xl bg-neutral-900/60 border border-white/5">
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-red-400/90 font-semibold">
                        The Challenge
                      </span>
                      <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                        {project.problem}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/5 space-y-1">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 font-semibold">
                        Technical Solution
                      </span>
                      <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                        {project.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Architecture Steps & Key Features */}
                <div className="lg:col-span-5 min-w-0 space-y-4">
                  <div className="p-4 rounded-2xl bg-neutral-900/60 border border-white/5 space-y-3">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-1.5 font-semibold">
                      <Workflow size={13} />
                      Architecture Pipeline
                    </h4>
                    <ul className="space-y-2">
                      {project.architecture.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex items-start gap-2 text-xs text-neutral-300 font-mono"
                        >
                          <span className="text-cyan-400 font-bold shrink-0">
                            0{sIdx + 1}.
                          </span>
                          <span className="text-neutral-400 font-light font-sans">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
                      <Sparkles size={12} className="text-cyan-400" />
                      Key Capabilities
                    </h4>
                    <ul className="space-y-1.5">
                      {project.features.slice(0, 3).map((f, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-neutral-400 font-light"
                        >
                          <span className="w-1 h-1 rounded-full bg-cyan-400 mt-2 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Footer: Tech Stack Badges & Verified GitHub / Demo Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[11px] font-mono text-neutral-500 mr-2">
                    Stack:
                  </span>
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-neutral-900 text-neutral-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-700/80 hover:border-cyan-500/50 text-xs font-mono font-medium transition-all duration-200 shadow-md"
                  >
                    <GithubIcon size={15} />
                    <span>View Repository</span>
                    <ExternalLink size={12} className="text-cyan-400" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 text-xs font-bold transition-all"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Engineering Systems Grid */}
        {additionalProjects.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
              Additional Systems &amp; Deployed Applications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalProjects.map((project) => (
                <div
                  key={project.name}
                  className="group min-w-0 p-6 sm:p-8 rounded-3xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-400">
                        <Calendar size={12} className="text-cyan-400" />
                        {project.period}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {project.name}
                      </h4>
                      <p className="text-xs sm:text-sm font-medium text-cyan-400 font-mono mt-1">
                        {project.tagline}
                      </p>
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-3 gap-2">
                      {project.metrics.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="min-w-0 p-2.5 rounded-xl bg-neutral-900/90 border border-white/5"
                        >
                          <p className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 truncate">
                            {m.label}
                          </p>
                          <p className="text-xs font-bold text-white font-mono mt-0.5 truncate group-hover:text-cyan-300 transition-colors">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-300 font-light leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 pt-1">
                      {project.features.map((f, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2 text-xs text-neutral-400 font-light"
                        >
                          <span className="w-1 h-1 rounded-full bg-cyan-400 mt-2 shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-white/5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-neutral-900 text-neutral-300 border border-white/5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white border border-neutral-700/80 hover:border-cyan-500/50 text-xs font-mono font-medium transition-all duration-200"
                      >
                        <GithubIcon size={14} />
                        <span>View Repository</span>
                        <ExternalLink size={12} className="text-cyan-400" />
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 text-xs font-bold transition-all shadow-md shadow-cyan-500/10"
                        >
                          <span>Live Demo</span>
                          <ExternalLink size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GitHub Developer Ecosystem Showcase Banner */}
        <div className="p-8 sm:p-10 rounded-3xl border border-cyan-500/20 bg-gradient-to-br from-neutral-900/90 via-neutral-900/50 to-neutral-950 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 max-w-xl z-10">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-400">
              <GitBranch size={14} />
              <span>Developer Presence</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Explore More on GitHub @{personalInfo.githubUsername}
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
              Browse backend services, Java OOP systems, 250+ DSA solutions, and applied AI repositories directly on GitHub.
            </p>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold text-xs tracking-wide uppercase transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-xl shadow-cyan-500/10 shrink-0 z-10"
          >
            <GithubIcon size={16} />
            <span>Visit GitHub Profile</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
