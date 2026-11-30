"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  Server,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  X,
  CreditCard,
  Code2,
} from "lucide-react";
import projects from "@/data/projects";

const filterCategories = [
  { id: "featured", label: "Featured Systems" },
  { id: "Fullstack", label: "Full-Stack Platforms" },
  { id: "Frontend", label: "Frontend Applications" },
  { id: "all", label: "All Works" },
];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("featured");
  const [selectedProject, setSelectedProject] = useState(null);

  // Trustora Bank is project #1
  const trustora = projects.find((p) => p.title.includes("Trustora")) || projects[0];
  const bloodBridge = projects.find((p) => p.title.includes("BloodBridge"));
  const driveMart = projects.find((p) => p.title.includes("DriveMart"));

  // Filtered remaining projects
  const filteredList = projects.filter((p) => {
    if (activeFilter === "featured") {
      return ["Trustora Bank", "BloodBridge", "DriveMart", "BeautyVault", "StudyNook"].includes(p.title);
    }
    if (activeFilter === "all") return true;
    return p.category === activeFilter;
  });

  return (
    <section id="projects" className="py-28 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              04 / Selected Engineering Works
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Production platforms &amp;{" "}
              <span className="text-gradient-primary">technical case studies.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md font-normal leading-relaxed">
            Architected with modern web technologies, strict type safety, dependable backend databases, and polished interfaces.
          </p>
        </div>

        {/* ======================================================== */}
        {/* PROMINENT SHOWCASE 1: TRUSTORA BANK (FLAGSHIP FINTECH) */}
        {/* ======================================================== */}
        <div className="mb-20">
          <div className="p-6 sm:p-8 lg:p-12 rounded-3xl glass-card border border-primary/25 relative overflow-hidden shadow-elevation group">
            {/* Subtle Top-Right Ambient Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              {/* Left Column: Details & Technical Highlights */}
              <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2.5 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/30 font-semibold flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Flagship Project
                    </span>
                    <span className="font-mono text-[11px] uppercase text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-full border border-border">
                      FinTech Platform
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-4">
                    {trustora.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-6 font-normal">
                    {trustora.desc}
                  </p>

                  {/* Core Architecture Capabilities */}
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-xl glass border border-border/70 flex items-start gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-semibold text-foreground block">
                          Role-Based Access
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          Admin, Manager, Customer portals
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl glass border border-border/70 flex items-start gap-2.5">
                      <CreditCard className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-semibold text-foreground block">
                          Transaction Safety
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          PIN verification &amp; transfer consistency
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl glass border border-border/70 flex items-start gap-2.5">
                      <Layers className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-semibold text-foreground block">
                          Centralized State
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          Redux Toolkit &amp; Recharts analytics
                        </span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl glass border border-border/70 flex items-start gap-2.5">
                      <Code2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-semibold text-foreground block">
                          Full-Stack TypeScript
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          Next.js App Router &amp; MongoDB
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {trustora.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-muted/60 text-foreground/80 border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/80">
                  <a
                    href={trustora.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md group"
                  >
                    <span>Launch Live Platform</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>

                  {trustora.github && (
                    <a
                      href={trustora.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                    >
                      <Github className="w-4 h-4" />
                      <span>Source Code</span>
                    </a>
                  )}

                  <button
                    onClick={() => setSelectedProject(trustora)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-mono text-muted-foreground hover:text-foreground glass border border-border transition-all ml-auto"
                  >
                    <span>Architecture Deep-Dive</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Column: High-Res Project Preview */}
              <div className="lg:col-span-6 relative">
                <div className="relative rounded-2xl overflow-hidden glass border border-white/10 shadow-elevation group/preview">
                  <div className="aspect-[16/10] overflow-hidden">
                    <Image
                      src={trustora.img}
                      alt="Trustora Bank Dashboard Interface"
                      priority
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/preview:scale-105"
                    />
                  </div>

                  {/* Glass Float Badges on Image */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl glass-card border border-white/15 text-[11px] font-mono text-foreground font-semibold flex items-center gap-1.5 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Live Production App
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl glass-card border border-white/15 backdrop-blur-xl flex items-center justify-between text-xs">
                    <span className="text-foreground font-medium">
                      Next.js 15+ • MongoDB • Redux • Better Auth
                    </span>
                    <button
                      onClick={() => setSelectedProject(trustora)}
                      className="text-primary hover:underline font-mono text-[11px] flex items-center gap-1"
                    >
                      View Specs <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ======================================================== */}
        {/* ASYMMETRIC DUAL SPOTLIGHT: BLOODBRIDGE & DRIVEMART */}
        {/* ======================================================== */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {/* BloodBridge */}
          {bloodBridge && (
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-border flex flex-col justify-between hover:border-primary/30 transition-all duration-300 group shadow-card">
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden glass border border-white/10 mb-6">
                  <Image
                    src={bloodBridge.img}
                    alt={bloodBridge.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10">
                      Community Health Platform
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {bloodBridge.title}
                  </h4>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Next.js • Express • MongoDB
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                  {bloodBridge.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {bloodBridge.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/70">
                <div className="flex items-center gap-2">
                  <a
                    href={bloodBridge.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  {bloodBridge.githubClient && (
                    <a
                      href={bloodBridge.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-xl glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-all"
                      title="Client Repo"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {bloodBridge.githubServer && (
                    <a
                      href={bloodBridge.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-xl glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-all"
                      title="Server Repo"
                    >
                      <Server className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(bloodBridge)}
                  className="font-mono text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1"
                >
                  Challenges &amp; Details <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

          {/* DriveMart */}
          {driveMart && (
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-border flex flex-col justify-between hover:border-primary/30 transition-all duration-300 group shadow-card">
              <div>
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden glass border border-white/10 mb-6">
                  <Image
                    src={driveMart.img}
                    alt={driveMart.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white border border-white/10">
                      Full-Stack TypeScript
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 mb-2">
                  <h4 className="text-xl sm:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {driveMart.title}
                  </h4>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    TypeScript • Next.js • MongoDB
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-5">
                  {driveMart.desc}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {driveMart.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/70">
                <div className="flex items-center gap-2">
                  <a
                    href={driveMart.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  {driveMart.githubClient && (
                    <a
                      href={driveMart.githubClient}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-xl glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-all"
                      title="Client Repo"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {driveMart.githubServer && (
                    <a
                      href={driveMart.githubServer}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-xl glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-all"
                      title="Server Repo"
                    >
                      <Server className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProject(driveMart)}
                  className="font-mono text-[11px] text-muted-foreground hover:text-foreground flex items-center gap-1"
                >
                  Challenges &amp; Details <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* CURATED PROJECT ARCHIVE & FILTER TABS */}
        {/* ======================================================== */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/80">
            <div>
              <h4 className="text-xl font-bold text-foreground tracking-tight">
                More Engineering Works
              </h4>
              <p className="text-xs text-muted-foreground">
                Filter by architecture type or explore all builds
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {filterCategories.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setActiveFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                    activeFilter === f.id
                      ? "bg-foreground text-background font-semibold"
                      : "text-muted-foreground hover:text-foreground glass border border-border"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid of Secondary Projects */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredList
              .filter(
                (p) =>
                  p.title !== trustora.title &&
                  p.title !== bloodBridge?.title &&
                  p.title !== driveMart?.title
              )
              .map((project) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-5 rounded-2xl glass-card border border-border hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-card"
                >
                  <div>
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden glass border border-white/10 mb-4">
                      <Image
                        src={project.img}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute top-2.5 left-2.5">
                        <span className="font-mono text-[9px] uppercase px-2 py-0.5 rounded-full bg-black/60 text-white border border-white/10">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <h5 className="text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors tracking-tight">
                      {project.title}
                    </h5>

                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                      {project.desc}
                    </p>

                    <div className="flex flex-wrap gap-1 mb-5">
                      {project.tags.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[9px] px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border"
                        >
                          {t}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="font-mono text-[9px] px-1.5 py-0.5 rounded text-muted-foreground">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-border/70 text-xs">
                    <div className="flex items-center gap-2">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-primary inline-flex items-center gap-1 font-medium transition-colors"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      {project.githubClient && (
                        <a
                          href={project.githubClient}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                        >
                          <Github className="w-3 h-3" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="font-mono text-[10px] text-primary hover:underline flex items-center gap-0.5"
                    >
                      Case Study <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ======================================================== */}
      {/* DETAILED CASE STUDY & ARCHITECTURAL MODAL */}
      {/* ======================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-card border border-white/10 shadow-elevation p-6 sm:p-8 z-10 bg-card"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Header */}
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-primary">
                  <span className="uppercase tracking-wider">{selectedProject.category} Architecture</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>

              {/* Modal Image */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden glass border border-white/10 mb-6">
                <Image
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Description */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
                  System Overview
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed font-normal">
                  {selectedProject.desc}
                </p>
              </div>

              {/* Verified Challenges Solved */}
              {selectedProject.challenges && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 mb-4">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-amber-400 font-semibold mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    Engineering Challenges &amp; Technical Solutions
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {selectedProject.challenges}
                  </p>
                </div>
              )}

              {/* Planned Scalability & Improvements */}
              {selectedProject.improvements && (
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 mb-6">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase text-primary font-semibold mb-2">
                    <Lightbulb className="w-4 h-4" />
                    Architectural Roadmap &amp; Improvements
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    {selectedProject.improvements}
                  </p>
                </div>
              )}

              {/* Tech Stack Pills */}
              <div className="mb-8">
                <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1 rounded-lg bg-muted border border-border text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
                  >
                    <span>Open Live Application</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}

                {selectedProject.githubClient && (
                  <a
                    href={selectedProject.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>Client Code</span>
                  </a>
                )}

                {selectedProject.githubServer && (
                  <a
                    href={selectedProject.githubServer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                  >
                    <Server className="w-4 h-4" />
                    <span>Server Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
