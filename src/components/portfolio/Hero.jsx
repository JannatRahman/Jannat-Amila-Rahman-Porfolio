"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Code2,
  Cpu,
  Layers,
  ArrowUpRight,
} from "lucide-react";
import heroAvatar from "../../assets/main-hero.jpeg";

const textContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const textItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

const tickerItems = [
  "Next.js 15+ App Router",
  "Full-Stack TypeScript",
  "Role-Based Access Control (RBAC)",
  "MongoDB Aggregation Pipelines",
  "FinTech Architecture & Workflows",
  "Better Auth Session Management",
  "Redux Toolkit Centralized State",
  "RESTful API Architecture",
  "Performant Micro-Interactions",
  "Clean Code & Responsive Systems",
];

export function Hero() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const scrollToProjects = (e) => {
    const el = document.getElementById("projects");
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[95vh] flex flex-col justify-center pt-32 pb-16 overflow-hidden"
    >
      {/* Dynamic Animated Ambient Glow Backgrounds */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      {/* Slowly Pulsing Ambient Lights */}
      <div className="absolute top-1/4 -left-40 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[140px] pointer-events-none animate-pulse-glow" />
      <div
        className="absolute bottom-10 -right-40 w-[500px] h-[500px] rounded-full bg-secondary/15 blur-[140px] pointer-events-none animate-pulse-glow"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-highlight/5 blur-[160px] pointer-events-none"
      />

      {/* Floating Geometric Orbs / Elements */}
      <div className="hidden lg:block absolute top-28 left-[10%] w-16 h-16 rounded-2xl glass border border-primary/20 rotate-12 animate-float pointer-events-none" />
      <div className="hidden lg:block absolute bottom-36 left-[4%] w-12 h-12 rounded-full glass border border-secondary/20 -rotate-12 animate-float-reverse pointer-events-none" />
      <div className="hidden lg:block absolute top-36 right-[8%] w-14 h-14 rounded-2xl glass border border-highlight/25 rotate-45 animate-float pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 my-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Introduction & CTAs */}
          <motion.div
            variants={textContainer}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Availability & Location Pill */}
            <motion.div
              variants={textItem}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass border border-border text-xs mb-8 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-foreground font-semibold">
                Available for Full-Stack Roles
              </span>
              <span className="text-muted-foreground/60">•</span>
              <span className="text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Dhaka, Bangladesh (GMT+6)
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={textItem}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] mb-6 text-foreground"
            >
              Engineering resilient web systems and{" "}
              <span className="text-gradient-primary">refined interfaces.</span>
            </motion.h1>

            {/* Professional Subtitle */}
            <motion.p
              variants={textItem}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed font-normal"
            >
              I&apos;m <span className="text-foreground font-semibold">Amila Rahman</span>, a
              Full-Stack Web Developer building thoughtful digital products with{" "}
              <span className="text-foreground font-medium">Next.js</span>,{" "}
              <span className="text-foreground font-medium">TypeScript</span>, and{" "}
              <span className="text-foreground font-medium">MongoDB</span>. From complex
              fintech platforms to modern web architectures, I design for clean code, dependable data consistency, and effortless user experiences.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={textItem}
              className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-glow group cursor-pointer"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Functional View Resume Button (Opens PDF in New Tab) */}
              <a
                href="https://drive.google.com/file/d/1BIBrueRrh_ogsDdNRSqnLDhFIBdL361w/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm glass border border-border hover:border-primary/50 text-foreground transition-all duration-200 group cursor-pointer"
              >
                <FileText className="w-4 h-4 text-primary" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </motion.div>

            {/* Social & Verification Badges */}
            <motion.div
              variants={textItem}
              className="flex items-center gap-4 pt-6 border-t border-border/80 w-full"
            >
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                Connect
              </span>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/JannatRahman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass border border-border hover:border-primary/50 grid place-items-center text-muted-foreground hover:text-foreground transition-all duration-200"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="https://www.linkedin.com/in/jannat-amila-rahman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass border border-border hover:border-primary/50 grid place-items-center text-muted-foreground hover:text-foreground transition-all duration-200"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href="mailto:jannatrahman1290@gmail.com"
                  className="w-10 h-10 rounded-xl glass border border-border hover:border-primary/50 grid place-items-center text-muted-foreground hover:text-foreground transition-all duration-200"
                  aria-label="Email Amila Rahman"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 ml-auto text-xs font-mono text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Verified Stack &amp; Projects</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Layered Editorial Composition with Subtle Scroll Parallax */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            style={prefersReducedMotion ? undefined : { y: portraitParallaxY }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-primary/30 via-secondary/20 to-highlight/30 blur-2xl opacity-60 pointer-events-none" />

              {/* Main Photo Card */}
              <div className="relative rounded-3xl overflow-hidden glass border border-white/10 shadow-elevation">
                {/* Header Bar */}
                <div className="px-5 py-3 border-b border-border/80 flex items-center justify-between bg-card/40">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    amila.fullstack.ts
                  </span>
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                </div>

                {/* Portrait */}
                <div className="relative aspect-[4/4.6] overflow-hidden group">
                  <Image
                    src={heroAvatar}
                    alt="Jannat Amila Rahman - Full-Stack Developer"
                    priority
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

                  {/* Bottom Portrait Tag */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl glass-card border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-bold text-foreground">
                        Amila Rahman
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        Next.js • TypeScript • MongoDB
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-md bg-primary/20 text-primary border border-primary/30 font-mono text-[10px] font-semibold">
                      Full-Stack
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Tech Badge 1: System Spec (Top Right) */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="hidden sm:flex absolute -top-5 -right-5 px-4 py-2.5 rounded-2xl glass-card border border-primary/40 shadow-glow items-center gap-2.5 animate-float"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="text-xs font-semibold text-foreground">
                  Featured: <span className="text-primary">Trustora Bank</span>
                </div>
              </motion.div>

              {/* Floating Tech Badge 2: Architecture (Bottom Left) */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="hidden sm:flex absolute -bottom-5 -left-5 px-4 py-3 rounded-2xl glass-card border border-border shadow-elevation items-center gap-3 animate-float-reverse"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-mono text-[9px] uppercase text-muted-foreground tracking-wider">
                    Core Security
                  </div>
                  <div className="text-xs font-bold text-foreground">
                    RBAC &amp; Transaction PIN
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Horizontal Marquee / Ticker Tape */}
      <div className="mt-14 pt-6 pb-2 border-y border-border/60 overflow-hidden relative bg-card/30 backdrop-blur-sm">
        <div className="flex w-max animate-marquee">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <div key={idx} className="flex items-center gap-6 px-6 shrink-0">
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground font-medium">
                {item}
              </span>
              <span className="text-primary font-bold">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
