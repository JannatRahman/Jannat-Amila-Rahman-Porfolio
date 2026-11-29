"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Github, Layers, AlertTriangle, Sparkles, Link2, Server, ArrowUpRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import projects from "@/data/projects";

const filters = ["All", "Frontend", "Fullstack"];

function ProjectCard({ project, index, onSelect }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-150, 150], [6, -6]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-6, 6]), { stiffness: 300, damping: 30 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.92, filter: "blur(4px)" }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group relative rounded-2xl overflow-hidden border border-white/[0.06] bg-[#13132a]/60 backdrop-blur-xl hover:border-primary/30 transition-all duration-500 hover:shadow-[0_8px_40px_-8px_oklch(0.62_0.21_280/0.2)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.img}
          alt={project.title}
          width={800}
          height={600}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#13132a] via-[#13132a]/20 to-transparent" />

        <div className="absolute top-3 left-3">
          <span className="text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider bg-black/50 backdrop-blur-md text-white/80 border border-white/10">
            {project.category}
          </span>
        </div>

        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center gap-2.5 pb-5">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-gradient-primary grid place-items-center glow-subtle text-primary-foreground"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </motion.a>
          {project.githubClient && (
            <motion.a
              href={project.githubClient}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md grid place-items-center border border-white/15 text-white/80 hover:text-white hover:border-white/30 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title="Client Repo"
            >
              <Github className="w-3.5 h-3.5" />
            </motion.a>
          )}
          {project.githubServer && (
            <motion.a
              href={project.githubServer}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md grid place-items-center border border-white/15 text-white/80 hover:text-white hover:border-white/30 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title="Server Repo"
            >
              <Server className="w-3.5 h-3.5" />
            </motion.a>
          )}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display font-bold text-[17px] mb-1.5 text-white/95 group-hover:text-gradient-primary transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-[13px] text-white/50 mb-4 leading-relaxed line-clamp-2">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((t) => (
            <span key={t} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] text-white/50 border border-white/[0.06] font-medium tracking-wide">
              {t}
            </span>
          ))}
        </div>
        <motion.button
          onClick={() => onSelect(project)}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2.5 rounded-xl bg-white/[0.04] hover:bg-primary/10 border border-white/[0.06] hover:border-primary/30 text-[13px] font-medium text-white/70 hover:text-primary transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
        >
          View Details
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.button>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <Dialog open={!!project} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-[#0e0e1a] border-white/10 p-0">
        <div className="relative w-full overflow-hidden">
          <Image
            src={project.img}
            alt={project.title}
            width={1200}
            height={675}
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e1a] via-transparent to-transparent" />
        </div>

        <div className="px-6 pb-6 -mt-12 relative space-y-5">
          <DialogHeader className="text-left">
            <DialogTitle className="text-2xl font-display font-bold text-white">
              {project.title}
            </DialogTitle>
          </DialogHeader>

          <div>
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-primary" />
              <h4 className="font-display font-semibold text-sm text-white/90">Tech Stack</h4>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((t) => (
                <span key={t} className="text-xs px-3 py-1.5 rounded-lg bg-primary/15 text-primary border border-primary/25 font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm text-white/70 leading-relaxed">{project.desc}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <h4 className="font-display font-semibold text-sm text-white/90">Challenges</h4>
              </div>
              <p className="text-xs text-white/60 leading-relaxed pl-6 border-l-2 border-amber-400/30">
                {project.challenges}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <h4 className="font-display font-semibold text-sm text-white/90">Future Plans</h4>
              </div>
              <p className="text-xs text-white/60 leading-relaxed pl-6 border-l-2 border-emerald-400/30">
                {project.improvements}
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="flex-1 py-2.5 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2 glow-subtle"
            >
              <Link2 className="w-4 h-4" />
              Live Demo
            </motion.a>
            {project.githubClient && (
              <motion.a
                href={project.githubClient}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-2.5 rounded-xl glass border border-white/10 hover:border-white/20 text-sm font-medium text-white/80 flex items-center justify-center gap-2"
              >
                <Github className="w-4 h-4" />
                {project.githubServer ? "Client Repo" : "GitHub Repo"}
              </motion.a>
            )}
            {project.githubServer && (
              <motion.a
                href={project.githubServer}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="flex-1 py-2.5 rounded-xl glass border border-white/10 hover:border-white/20 text-sm font-medium text-white/80 flex items-center justify-center gap-2"
              >
                <Server className="w-4 h-4" />
                Server Repo
              </motion.a>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const featured = projects.slice(0, 3);
  const filtered = filter === "All" ? featured : featured.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold tracking-[0.2em] text-sm uppercase">Recent Work</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Featured <span className="text-gradient-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            A selection of projects that showcase my skills and experience.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-14 flex-wrap">
          {filters.map((f) => (
            <motion.button
              key={f}
              onClick={() => setFilter(f)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? "bg-gradient-primary text-primary-foreground glow-subtle"
                  : "glass hover:border-primary/30 hover:text-foreground text-muted-foreground border border-white/5"
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} onSelect={setSelectedProject} />
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-14"
        >
          <Link href="/projects">
            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl glass border border-white/5 hover:border-primary/30 text-sm font-medium text-muted-foreground hover:text-primary transition-all duration-300 cursor-pointer"
            >
              View All Projects
              <ArrowUpRight className="w-4 h-4" />
            </motion.span>
          </Link>
        </motion.div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
