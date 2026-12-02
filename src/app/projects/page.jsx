"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Server,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { ProjectModal } from "@/components/portfolio/ProjectModal";
import projects from "@/data/projects";

const filterCategories = [
  { id: "All", label: "All Works" },
  { id: "Fullstack", label: "Full-Stack Platforms" },
  { id: "Frontend", label: "Frontend Systems" },
];

function ArchiveCard({ project, index, onSelect }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const isFlagship = project.title === "Trustora Bank";

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(91, 140, 255, 0.12), transparent 70%)`;

  return (
    <motion.article
      layout={!prefersReducedMotion}
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        delay: Math.min(index * 0.04, 0.25),
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={`group relative rounded-3xl overflow-hidden border glass-card transition-colors duration-300 flex flex-col justify-between ${
        isFlagship
          ? "border-primary/45 hover:border-primary/75 shadow-glow"
          : "border-border hover:border-primary/45 shadow-card"
      }`}
    >
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          style={{ background: spotlight }}
        />
      )}

      <div>
        <div className="relative aspect-[16/9.5] overflow-hidden bg-muted/30">
          <Image
            src={project.img}
            alt={`${project.title} preview`}
            width={900}
            height={535}
            loading={index < 2 ? "eager" : "lazy"}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent pointer-events-none" />

          <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20">
            <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-black/65 backdrop-blur-md text-white border border-white/15">
              {project.category}
            </span>
            {isFlagship && (
              <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wider bg-primary text-primary-foreground flex items-center gap-1 shadow-sm">
                <Sparkles className="w-2.5 h-2.5" />
                Flagship
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="w-8 h-8 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-md hover:scale-110 transition-transform"
                title="Live Demo"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {(project.github || project.githubClient) && (
              <a
                href={project.github || project.githubClient}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} repository`}
                className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20 grid place-items-center hover:text-primary hover:scale-110 transition-all"
                title={project.githubServer ? "Client Repository" : "GitHub Repository"}
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        <div className="relative z-20 p-5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h2 className="font-display font-bold text-lg sm:text-xl text-foreground group-hover:text-primary transition-colors tracking-tight">
              {project.title}
            </h2>
            {isFlagship && (
              <span className="font-mono text-[10px] text-primary inline-flex items-center gap-1 shrink-0 bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                <ShieldCheck className="w-3 h-3" />
                FinTech
              </span>
            )}
          </div>

          <p className="text-xs sm:text-[13px] text-muted-foreground mb-3.5 leading-relaxed line-clamp-2">
            {project.desc}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-muted/70 text-foreground/85 border border-border"
              >
                {t}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className="text-[10px] font-mono px-1.5 py-0.5 text-muted-foreground">
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="relative z-20 px-5 pb-4 pt-3 flex items-center justify-between border-t border-border/70 text-xs gap-2">
        <div className="flex items-center gap-3 flex-wrap">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-primary hover:underline"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          )}

          {project.githubClient && (
            <a
              href={project.githubClient}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>{project.githubServer ? "Client" : "GitHub"}</span>
            </a>
          )}

          {project.githubServer && (
            <a
              href={project.githubServer}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Server className="w-3.5 h-3.5" />
              <span>Server</span>
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0"
        >
          <Sparkles className="w-3 h-3 text-primary" />
          <span>Case Study</span>
        </button>
      </div>
    </motion.article>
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
              Complete Engineering Archive ({projects.length})
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              All Engineering{" "}
              <span className="text-gradient-primary">Projects.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filterCategories.map((c) => (
              <button
                key={c.id}
                type="button"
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

        {/* Archive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <ArchiveCard
                key={project.title}
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
