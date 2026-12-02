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
  ExternalLink,
  Github,
  Server,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import projects from "@/data/projects";
import { ProjectModal } from "./ProjectModal";

const FEATURED_TITLES = ["Trustora Bank", "BloodBridge", "DriveMart"];

function BentoCard({ project, index, onSelect, variant = "secondary" }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const isFlagship = variant === "flagship";

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(91, 140, 255, 0.14), transparent 70%)`;

  const displayTags = isFlagship
    ? project.tags.slice(0, 5)
    : project.tags.slice(0, 4);

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={`group relative rounded-3xl overflow-hidden border glass-card transition-colors duration-300 flex ${
        isFlagship
          ? "md:col-span-2 lg:col-span-7 lg:row-span-2 flex-col md:flex-row lg:flex-col border-primary/40 hover:border-primary/70 shadow-glow"
          : "md:col-span-1 lg:col-span-5 flex-col border-border hover:border-primary/45 shadow-card"
      }`}
    >
      {/* Subtle Cursor Spotlight Overlay */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
          style={{ background: spotlight }}
        />
      )}

      {/* Primary Visual: Project Screenshot */}
      <div
        className={`relative overflow-hidden bg-muted/30 shrink-0 ${
          isFlagship
            ? "aspect-[16/10] md:aspect-auto md:w-[55%] lg:w-full lg:flex-1 lg:min-h-[300px]"
            : "aspect-[16/9] lg:aspect-[16/8.6] w-full"
        }`}
      >
        <Image
          src={project.img}
          alt={`${project.title} preview`}
          width={isFlagship ? 1200 : 800}
          height={isFlagship ? 750 : 450}
          priority={isFlagship}
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Editorial Gradient Fade */}
        <div
          className={`absolute inset-0 pointer-events-none ${
            isFlagship
              ? "bg-gradient-to-t from-card via-card/20 to-transparent md:bg-gradient-to-r md:from-transparent md:via-card/15 md:to-card lg:bg-gradient-to-t lg:from-card lg:via-card/20 lg:to-transparent"
              : "bg-gradient-to-t from-card via-card/25 to-transparent"
          }`}
        />

        {/* Top-Left Index & Category Badge */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-2 z-20">
          <span className="font-mono text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider bg-black/65 backdrop-blur-md text-white border border-white/15">
            0{index + 1} • {project.category}
          </span>
          {isFlagship && (
            <span className="font-mono text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider bg-primary text-primary-foreground flex items-center gap-1 shadow-sm">
              <Sparkles className="w-2.5 h-2.5" />
              Flagship
            </span>
          )}
        </div>

        {/* Top-Right Hover Quick Launch */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20">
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
              aria-label={`Open ${project.title} GitHub repository`}
              className="w-8 h-8 rounded-full bg-black/70 backdrop-blur-md text-white border border-white/20 grid place-items-center hover:text-primary hover:scale-110 transition-all"
              title={project.githubServer ? "Client Repository" : "GitHub Repository"}
            >
              <Github className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      {/* Card Body & Footer */}
      <div
        className={`relative z-20 flex flex-col justify-between flex-1 ${
          isFlagship ? "p-5 sm:p-6 md:w-[45%] lg:w-full lg:flex-none" : "p-4 sm:p-5"
        }`}
      >
        <div>
          {/* Title Row */}
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3
              className={`font-display font-bold text-foreground group-hover:text-primary transition-colors tracking-tight ${
                isFlagship ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
              }`}
            >
              {project.title}
            </h3>
            {isFlagship && (
              <span className="font-mono text-[10px] text-primary inline-flex items-center gap-1 shrink-0 bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                <ShieldCheck className="w-3 h-3" />
                Digital Banking
              </span>
            )}
          </div>

          {/* Concise Description */}
          <p
            className={`text-muted-foreground leading-relaxed mb-3.5 ${
              isFlagship
                ? "text-xs sm:text-sm line-clamp-2 md:line-clamp-3 lg:line-clamp-2"
                : "text-xs line-clamp-2"
            }`}
          >
            {project.desc}
          </p>

          {/* Compact Tech Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {displayTags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-muted/70 text-foreground/85 border border-border"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > displayTags.length && (
              <span className="font-mono text-[10px] px-1.5 py-0.5 text-muted-foreground">
                +{project.tags.length - displayTags.length}
              </span>
            )}
          </div>
        </div>

        {/* Action Links Footer */}
        <div className="pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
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
            className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0"
          >
            <Sparkles className="w-3 h-3 text-primary" />
            <span>Case Study</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const featuredProjects = FEATURED_TITLES.map((title) =>
    projects.find((p) => p.title === title)
  ).filter(Boolean);

  return (
    <section id="projects" className="py-20 md:py-24 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              03 / Selected Works
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Featured <span className="text-gradient-primary">Projects.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md font-normal leading-relaxed">
            Three flagship full-stack platforms engineered with Next.js, TypeScript, and MongoDB—designed around real workflows and clean system architecture.
          </p>
        </motion.div>

        {/* Asymmetric 3-Card Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {featuredProjects.map((project, index) => (
            <BentoCard
              key={project.title}
              project={project}
              index={index}
              onSelect={setSelectedProject}
              variant={index === 0 ? "flagship" : "secondary"}
            />
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="flex justify-center mt-10">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 px-7 py-3 rounded-xl glass border border-primary/35 hover:border-primary text-sm font-semibold text-foreground hover:text-primary transition-all duration-300 shadow-sm"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
