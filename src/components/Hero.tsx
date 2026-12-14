"use client";

import Image from "next/image";
import { ArrowDown, FileText, Terminal, ShieldCheck, Sparkles } from "lucide-react";
import { personalInfo, heroMetrics, heroTerminal } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 overflow-hidden bg-tech-grid"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto w-full space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Technical Narrative & Actions */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            {/* Status Pill */}
            <div className="inline-flex max-w-full items-center gap-2.5 px-3.5 py-1.5 rounded-2xl sm:rounded-full border border-cyan-500/30 bg-neutral-900/80 backdrop-blur-md text-[11px] sm:text-xs font-mono text-neutral-300">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span className="leading-snug">{personalInfo.role}</span>
            </div>

            {/* Name & Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                Hi, I&apos;m{" "}
                <span className="bg-gradient-to-r from-white via-neutral-100 to-cyan-300 bg-clip-text text-transparent">
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-cyan-400 font-mono">
                Building Containerized APIs, Full-Stack Platforms &amp; Applied AI Systems
              </p>
            </div>

            {/* Concise Story */}
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
              Computer Science Engineering (AIML) undergraduate at UPES (CGPA 8.64/10.0) and former IBM Machine Learning
              Intern. Experienced building containerized FastAPI and Flask microservices, Next.js &amp; React TypeScript
              interfaces, and relational schemas in PostgreSQL and MySQL, backed by 250+ DSA problems solved.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => handleScroll("#projects")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-semibold text-xs tracking-wide uppercase transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-lg shadow-cyan-500/20"
              >
                <span>Explore Projects</span>
                <ArrowDown size={14} />
              </button>

              <button
                onClick={() => handleScroll("#contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-neutral-700/80 hover:border-cyan-500/50 bg-neutral-900/60 hover:bg-neutral-800 text-neutral-200 hover:text-white font-medium text-xs tracking-wide uppercase transition-all duration-200"
              >
                <span>Contact Me</span>
              </button>

              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-neutral-700/80 hover:border-neutral-500 bg-neutral-900/40 text-neutral-300 hover:text-white font-medium text-xs tracking-wide transition-all duration-200"
              >
                <FileText size={15} className="text-cyan-400" />
                <span>Resume (PDF)</span>
              </a>
            </div>

            {/* Verified Developer Links */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 text-xs text-neutral-400">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <GithubIcon size={16} />
                <span className="font-mono">github/{personalInfo.githubUsername}</span>
              </a>
              <span className="text-neutral-700">|</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <LinkedinIcon size={16} />
                <span className="font-mono">in/{personalInfo.linkedinUsername}</span>
              </a>
            </div>
          </div>

          {/* Right Column: High-End Framed Photo & Interactive Terminal */}
          <div className="lg:col-span-5 min-w-0 flex flex-col items-center lg:items-end space-y-5">
            {/* Visual Photo Card with Ambient Backlight & Technical HUD */}
            <div className="relative group">
              {/* Radial Glow behind Image */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500/30 to-blue-600/30 blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

              <div className="relative w-64 sm:w-72 aspect-[4/5] rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl">
                <Image
                  src="/images/hero.jpg"
                  alt="Kushal Gupta - Software Engineer & Full-Stack Developer"
                  fill
                  priority
                  className="object-cover object-top filter brightness-[1.02] contrast-[1.03] group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 256px, 288px"
                />

                {/* Subtle vignette gradient at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent pointer-events-none" />

                {/* Floating badge inside photo card */}
                <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={16} className="text-cyan-400" />
                    <div>
                      <p className="text-[11px] font-semibold text-white">UPES AIML &apos;27</p>
                      <p className="text-[9px] text-neutral-400 font-mono">CGPA 8.64 / 10.0</p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                    IBM ML Intern
                  </span>
                </div>
              </div>

              {/* Technical corner brackets */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-cyan-400" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-cyan-400" />
            </div>

            {/* Interactive Technical Terminal Card */}
            <div className="w-full max-w-sm rounded-xl border border-white/10 bg-neutral-950/80 backdrop-blur-md p-3.5 shadow-xl font-mono text-[11px] space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-white/5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                  <span className="text-[10px] text-neutral-500 ml-1">system-diag.sh</span>
                </div>
                <Terminal size={12} className="text-cyan-400" />
              </div>

              <div className="space-y-1 text-neutral-300">
                <p className="text-cyan-400">
                  <span className="text-neutral-500">$ </span>
                  {heroTerminal.command}
                </p>
                <div className="text-[10px] text-neutral-400 space-y-0.5 pl-2 border-l border-cyan-500/30">
                  <p>
                    <span className="text-neutral-500">focus:</span> [{heroTerminal.output.coreFocus.slice(0, 3).join(", ")}]
                  </p>
                  <p>
                    <span className="text-neutral-500">stack:</span> [{heroTerminal.output.activeStack.slice(0, 5).join(", ")}]
                  </p>
                  <p>
                    <span className="text-neutral-500">research:</span> {heroTerminal.output.research}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Metrics HUD Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-4 border-t border-white/5">
          {heroMetrics.map((metric, i) => (
            <div
              key={i}
              className="glass-card min-w-0 p-4 rounded-xl border border-white/5 flex flex-col justify-between group hover:border-cyan-500/30 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider">
                  {metric.detail}
                </span>
                <Sparkles size={12} className="text-neutral-600 group-hover:text-cyan-400 transition-colors" />
              </div>
              <div className="mt-2">
                <p className="text-2xl sm:text-3xl font-extrabold text-white font-mono tracking-tight group-hover:text-cyan-300 transition-colors">
                  {metric.value}
                </p>
                <p className="text-xs text-neutral-400 mt-0.5">{metric.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
