"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ExternalLink,
  Github,
  Server,
  X,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl glass-card border border-white/10 shadow-elevation p-6 sm:p-7 z-10 bg-card"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full glass border border-border grid place-items-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-4 pr-8">
          <div className="flex items-center gap-2 mb-1.5 font-mono text-[11px] text-primary">
            <span className="uppercase tracking-wider">
              {project.category} Architecture
            </span>
          </div>
          <h3
            id="project-modal-title"
            className="text-xl sm:text-2xl font-bold text-foreground tracking-tight"
          >
            {project.title}
          </h3>
        </div>

        <div className="relative aspect-[16/9] rounded-xl overflow-hidden glass border border-white/10 mb-5">
          <Image
            src={project.img}
            alt={project.title}
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="mb-5">
          <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-1.5">
            System Overview
          </h4>
          <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed font-normal">
            {project.desc}
          </p>
        </div>

        {project.challenges && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 mb-3.5">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-amber-400 font-semibold mb-1.5">
              <AlertTriangle className="w-3.5 h-3.5" />
              Technical Challenges &amp; Solutions
            </div>
            <p className="text-xs text-foreground/90 leading-relaxed">
              {project.challenges}
            </p>
          </div>
        )}

        {project.improvements && (
          <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/20 mb-5">
            <div className="flex items-center gap-1.5 text-xs font-mono uppercase text-primary font-semibold mb-1.5">
              <Lightbulb className="w-3.5 h-3.5" />
              Planned Improvements &amp; Roadmap
            </div>
            <p className="text-xs text-foreground/90 leading-relaxed">
              {project.improvements}
            </p>
          </div>
        )}

        <div className="mb-6">
          <h4 className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
            Technology Stack
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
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
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md"
            >
              <span>Open Live Demo</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Repository</span>
            </a>
          )}

          {project.githubClient && (
            <a
              href={project.githubClient}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Client Repo</span>
            </a>
          )}

          {project.githubServer && (
            <a
              href={project.githubServer}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium glass border border-border hover:border-primary/40 text-foreground transition-all"
            >
              <Server className="w-3.5 h-3.5" />
              <span>Server Repo</span>
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
