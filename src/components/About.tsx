"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Brain, Cpu, Sparkles, Layers, ShieldCheck, MapPin } from "lucide-react";
import { aboutContent, personalInfo } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";

const pillarIcons = [Brain, Layers, Sparkles, Cpu];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative bg-neutral-950/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Engineering Philosophy"
            title="About Me"
            description="Bridging algorithmic theory with dependable, production-ready AI software."
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Polished Photo & Context Badges */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative group max-w-sm mx-auto lg:mx-0">
              {/* Backlight glow */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-transparent blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />

              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden glass-card border border-white/10 shadow-2xl">
                <Image
                  src="/images/about.jpg"
                  alt="Kushal Gupta - Professional Portrait"
                  fill
                  className="object-cover object-top filter brightness-[0.98] group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 384px, 420px"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent pointer-events-none" />

                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 space-y-1.5 p-3 rounded-xl bg-neutral-950/80 backdrop-blur-md border border-white/10 text-xs">
                  <div className="flex items-center justify-between text-white font-medium">
                    <span>{personalInfo.name}</span>
                    <span className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono">
                      <MapPin size={11} />
                      UPES, Dehradun
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400">
                    B.Tech CSE (Artificial Intelligence &amp; Machine Learning)
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Context Card */}
            <div className="p-4 rounded-xl glass-card border border-white/5 space-y-2 max-w-sm mx-auto lg:mx-0">
              <div className="flex items-center gap-2 text-xs text-neutral-300 font-medium">
                <ShieldCheck size={14} className="text-cyan-400" />
                <span>Certified Credentials</span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                Oracle OCI Generative AI Professional &bull; Oracle OCI AI Foundations &bull; Stanford University Advanced Learning Algorithms.
              </p>
            </div>
          </div>

          {/* Right Column: Narrative & Architectural Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-sm sm:text-base text-neutral-300 font-light leading-relaxed">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* 4 Architectural Pillars Bento Grid */}
            <div className="pt-4 space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400">
                Core Architectural Pillars
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {aboutContent.pillars.map((pillar, i) => {
                  const Icon = pillarIcons[i % pillarIcons.length];
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-xl glass-card border border-white/5 hover:border-cyan-500/30 transition-all duration-300 space-y-2 group"
                    >
                      <div className="flex items-center gap-2 text-white font-medium text-sm">
                        <div className="p-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 group-hover:scale-110 transition-transform">
                          <Icon size={14} />
                        </div>
                        <h4>{pillar.title}</h4>
                      </div>
                      <p className="text-xs text-neutral-400 leading-relaxed font-light">
                        {pillar.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
