"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Server,
  ArrowUpRight,
  Sparkles,
  AlertTriangle,
  Lightbulb,
  X,
} from "lucide-react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import projects from "@/data/projects";

const filterCategories = [
  { id: "All", label: "All Works" },
  { id: "Fullstack", label: "Full-Stack Platforms" },
  { id: "Frontend", label: "Frontend Systems" },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      <main className="pt-32 pb-24 container mx-auto px-6 max-w-7xl">
        {/* Top Back Link */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Overview</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-8 border-b border-border/80">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Complete Project Archive
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              All Engineering <span className="text-gradient-primary">Projects</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveFilter(c.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                  activeFilter === c.id
                    ? "bg-foreground text-background font-semibold"
                    : "text-muted-foreground hover:text-foreground glass border border-border"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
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

                  <h3 className="text-base font-bold text-foreground mb-1.5 group-hover:text-primary transition-colors tracking-tight">
                    {project.title}
                  </h3>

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

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                      >
                        <Github className="w-3 h-3" />
                        <span>Code</span>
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
                        <span>Client</span>
                      </a>
                    )}

                    {project.githubServer && (
                      <a
                        href={project.githubServer}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
                      >
                        <Server className="w-3 h-3" />
                        <span>Server</span>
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
        </div>
      </main>

      {/* Case Study Modal */}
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
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2 font-mono text-[11px] text-primary">
                  <span className="uppercase tracking-wider">{selectedProject.category} Architecture</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden glass border border-white/10 mb-6">
                <Image
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
                  System Overview
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed font-normal">
                  {selectedProject.desc}
                </p>
              </div>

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

      <Footer />
    </div>
  );
}
