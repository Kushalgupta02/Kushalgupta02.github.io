"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  ArrowUpRight,
  Copy,
  Check,
  MessageSquare,
  Phone,
} from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import SectionHeader from "./SectionHeader";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Name is required";
    if (!formData.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) errs.message = "Message is required";
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const emailSubject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name}`
    );
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.open(
      `mailto:${personalInfo.email}?subject=${emailSubject}&body=${emailBody}`,
      "_self"
    );
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative bg-neutral-950/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        <div>
          <SectionHeader
            badge="Direct Communication"
            title="Get in Touch"
            description="Whether you have an opportunity, an AI/ML research question, or a project to build, my inbox is open."
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                Let&apos;s build something{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  meaningful.
                </span>
              </h3>
              <p className="text-sm text-neutral-400 font-light leading-relaxed">
                Currently open to Software Engineering, Full-Stack, and AI/ML Internship &amp; Full-Time roles.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              {/* Email Card with 1-click copy */}
              <div className="p-4 rounded-2xl glass-card border border-white/5 flex items-center justify-between gap-3 group">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                    <Mail size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-neutral-500">Email Address</p>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm text-white font-mono hover:text-cyan-400 transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white border border-white/5 transition-colors shrink-0"
                  aria-label="Copy email address"
                  title="Copy to clipboard"
                >
                  {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                </button>
              </div>

              {/* GitHub Link */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass-card border border-white/5 flex items-center justify-between gap-3 group hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                    <GithubIcon size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-neutral-500">GitHub</p>
                    <p className="text-xs sm:text-sm text-white font-mono group-hover:text-cyan-400 transition-colors">
                      @{personalInfo.githubUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-neutral-600 group-hover:text-cyan-400 transition-colors" />
              </a>

              {/* LinkedIn Link */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl glass-card border border-white/5 flex items-center justify-between gap-3 group hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                    <LinkedinIcon size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono text-neutral-500">LinkedIn</p>
                    <p className="text-xs sm:text-sm text-white font-mono group-hover:text-cyan-400 transition-colors">
                      in/{personalInfo.linkedinUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-neutral-600 group-hover:text-cyan-400 transition-colors" />
              </a>

              {/* Phone */}
              <div className="p-4 rounded-2xl glass-card border border-white/5 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-[11px] font-mono text-neutral-500">Phone</p>
                  <p className="text-xs sm:text-sm text-white font-mono">{personalInfo.phone}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/5 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <div className="flex items-center gap-2 text-white font-medium text-sm">
                  <MessageSquare size={16} className="text-cyan-400" />
                  <span>Send a Message</span>
                </div>
                <span className="text-[11px] font-mono text-neutral-500">Fast Response</span>
              </div>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-neutral-900/60 border border-cyan-500/30 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mx-auto text-cyan-400">
                    <Send size={20} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-white">Email Client Triggered</h4>
                    <p className="text-xs sm:text-sm text-neutral-400 max-w-md mx-auto leading-relaxed">
                      Your default mail application has been initialized with the message. You can also write directly to{" "}
                      <span className="text-cyan-400 font-mono">{personalInfo.email}</span>.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-mono text-neutral-300 transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-mono text-neutral-400">
                        Your Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData((d) => ({ ...d, name: e.target.value }))}
                        placeholder="Dr. John Doe"
                        className={`w-full px-4 py-2.5 rounded-xl bg-neutral-900/80 border text-xs sm:text-sm text-white placeholder:text-neutral-600 outline-none transition-colors focus:border-cyan-500/50 ${
                          errors.name ? "border-red-500/60" : "border-white/5"
                        }`}
                      />
                      {errors.name && <p className="text-[11px] text-red-400">{errors.name}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-mono text-neutral-400">
                        Your Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                        placeholder="john@example.com"
                        className={`w-full px-4 py-2.5 rounded-xl bg-neutral-900/80 border text-xs sm:text-sm text-white placeholder:text-neutral-600 outline-none transition-colors focus:border-cyan-500/50 ${
                          errors.email ? "border-red-500/60" : "border-white/5"
                        }`}
                      />
                      {errors.email && <p className="text-[11px] text-red-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="subject" className="text-xs font-mono text-neutral-400">
                      Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData((d) => ({ ...d, subject: e.target.value }))}
                      placeholder="Opportunity / Collaboration / Query"
                      className="w-full px-4 py-2.5 rounded-xl bg-neutral-900/80 border border-white/5 text-xs sm:text-sm text-white placeholder:text-neutral-600 outline-none transition-colors focus:border-cyan-500/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-mono text-neutral-400">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData((d) => ({ ...d, message: e.target.value }))}
                      placeholder="Tell me about your team, challenge, or project..."
                      className={`w-full px-4 py-3 rounded-xl bg-neutral-900/80 border text-xs sm:text-sm text-white placeholder:text-neutral-600 outline-none transition-colors resize-none focus:border-cyan-500/50 ${
                        errors.message ? "border-red-500/60" : "border-white/5"
                      }`}
                    />
                    {errors.message && <p className="text-[11px] text-red-400">{errors.message}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-semibold text-xs tracking-wide uppercase transition-all duration-200 hover:scale-[1.01] active:scale-95 shadow-lg shadow-cyan-500/20"
                  >
                    <Send size={14} />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
