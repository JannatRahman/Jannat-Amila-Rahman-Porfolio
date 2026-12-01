"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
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
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import projects from "@/data/projects";

const filterCategories = [
  { id: "All", label: "All Works" },
  { id: "Fullstack", label: "Full-Stack Platforms" },
  { id: "Frontend", label: "Frontend Systems" },
];

function ProjectCard({ project, index, onSelect }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-150, 150], [5, -5]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-5, 5]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isFlagship = project.title.includes("Trustora");

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.03, duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className={`group relative rounded-2xl overflow-hidden border glass-card transition-all duration-300 hover:shadow-card flex flex-col justify-between ${
        isFlagship
          ? "border-primary/50 hover:border-primary/80 bg-gradient-to-b from-card via-card to-primary/5 shadow-glow"
          : "border-border hover:border-primary/40"
      }`}
    >
      <div>
        <div className="relative aspect-[16/9.5] overflow-hidden">
          <Image
            src={project.img}
            alt={project.title}
            width={900}
            height={535}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/25 to-transparent" />

          <div className="absolute top-3 left-3 flex items-center gap-1.5">
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/10">
              {project.category}
            </span>
            {isFlagship && (
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-primary text-primary-foreground flex items-center gap-1 shadow-sm">
                <Sparkles className="w-2.5 h-2.5" />
                Featured Flagship
              </span>
            )}
          </div>

          {/* Hover Actions */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center gap-2.5 pb-4 bg-background/25 backdrop-blur-[2px]">
            {project.live && (
              <motion.a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-md transition-transform"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                title="Launch Live Demo"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </motion.a>
            )}

            {project.github && (
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md grid place-items-center border border-white/20 text-white hover:text-primary transition-colors"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                title="Source Code"
              >
                <Github className="w-3.5 h-3.5" />
              </motion.a>
            )}

            {project.githubClient && (
              <motion.a
                href={project.githubClient}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md grid place-items-center border border-white/20 text-white hover:text-primary transition-colors"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                title="Client Repository"
              >
                <Github className="w-3.5 h-3.5" />
              </motion.a>
            )}

            {project.githubServer && (
              <motion.a
                href={project.githubServer}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md grid place-items-center border border-white/20 text-white hover:text-primary transition-colors"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                title="Server Repository"
              >
                <Server className="w-3.5 h-3.5" />
              </motion.a>
            )}
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3 className="font-display font-bold text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors tracking-tight">
              {project.title}
            </h3>
            {isFlagship && (
              <span className="font-mono text-[10px] text-primary flex items-center gap-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" />
                FinTech
              </span>
            )}
          </div>

          <p className="text-xs sm:text-[13px] text-muted-foreground mb-3.5 leading-relaxed line-clamp-2">
            {project.desc}
          </p>

          <div className="flex flex-wrap gap-1 mb-1">
            {project.tags.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-muted/60 text-muted-foreground border border-border"
              >
                {t}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded text-muted-foreground/70">
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pb-4 pt-2.5 flex items-center justify-between border-t border-border/60 text-xs">
        <div className="flex items-center gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {(project.github || project.githubClient) && (
            <a
              href={project.github || project.githubClient}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Code</span>
            </a>
          )}
        </div>

        <button
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-primary transition-colors cursor-pointer"
        >
          <Sparkles className="w-3 h-3 text-primary" />
          <span>Case Study</span>
        </button>
      </div>
    </motion.div>
  );
}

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

      <main className="pt-32 pb-20 container mx-auto px-6 max-w-7xl">
        {/* Top Back Link */}
        <div className="mb-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Overview</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-4 border-b border-border/80">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Complete Engineering Archive
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              All Engineering <span className="text-gradient-primary">Projects.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveFilter(c.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                  activeFilter === c.id
                    ? "bg-primary text-primary-foreground shadow-glow"
                    : "glass text-muted-foreground hover:text-foreground border border-border"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Balanced Two-Column Grid on Desktop, 1-Column on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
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
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl glass-card border border-white/10 shadow-elevation p-6 sm:p-7 z-10 bg-card"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1.5 font-mono text-[11px] text-primary">
                  <span className="uppercase tracking-wider">{selectedProject.category} Architecture</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                  {selectedProject.title}
                </h3>
              </div>

              <div className="relative aspect-[16/9] rounded-xl overflow-hidden glass border border-white/10 mb-5">
                <Image
                  src={selectedProject.img}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mb-5">
                <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-1.5">
                  System Overview
                </h4>
                <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal">
                  {selectedProject.desc}
                </p>
              </div>

              {selectedProject.challenges && (
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-3.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-amber-400 font-semibold mb-1.5">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Engineering Challenges &amp; Technical Solutions
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed">
                    {selectedProject.challenges}
                  </p>
                </div>
              )}

              {selectedProject.improvements && (
                <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 mb-5">
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-primary font-semibold mb-1.5">
                    <Lightbulb className="w-3.5 h-3.5" />
                    Architectural Roadmap &amp; Improvements
                  </div>
                  <p className="text-xs text-foreground/90 leading-relaxed">
                    {selectedProject.improvements}
                  </p>
                </div>
              )}

              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-muted border border-border text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-3 border-t border-border">
                {selectedProject.live && (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
                  >
                    <span>Open Live Demo</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>View Repository</span>
                  </a>
                )}

                {selectedProject.githubClient && (
                  <a
                    href={selectedProject.githubClient}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Client Code</span>
                  </a>
                )}

                {selectedProject.githubServer && (
                  <a
                    href={selectedProject.githubServer}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
                  >
                    <Server className="w-3.5 h-3.5" />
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
