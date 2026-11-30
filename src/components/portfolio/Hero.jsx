"use client";

import { motion } from "motion/react";
import Image from "next/image";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  Layers,
  Sparkles,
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

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-32 pb-20 overflow-hidden"
    >
      {/* Background Decorative Grid and Ambient Lights */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-primary/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -right-48 w-96 h-96 rounded-full bg-secondary/15 blur-[130px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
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
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass border border-border text-xs mb-8 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="font-mono text-foreground font-medium">
                Available for Full-Stack Roles
              </span>
              <span className="text-muted-foreground/50">•</span>
              <span className="text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3 text-muted-foreground" />
                Dhaka, BD (GMT+6)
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

            {/* Professional Subtitle / Positioning */}
            <motion.p
              variants={textItem}
              className="text-base sm:text-lg text-muted-foreground max-w-2xl mb-10 leading-relaxed font-normal"
            >
              I&apos;m <span className="text-foreground font-medium">Amila Rahman</span>, a
              Full-Stack Developer crafting reliable digital products with{" "}
              <span className="text-foreground font-medium">Next.js</span>,{" "}
              <span className="text-foreground font-medium">TypeScript</span>, and{" "}
              <span className="text-foreground font-medium">MongoDB</span>. From complex
              role-based fintech platforms to clean interactive applications, I bridge
              backend logic with thoughtful frontend architecture.
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={textItem}
              className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm bg-foreground text-background hover:bg-foreground/90 transition-all duration-200 shadow-md group"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="https://drive.google.com/file/d/19laPeOXs-VI3IY1a3nak2O9QS0LpMP66/view"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm glass border border-border hover:border-primary/40 text-foreground transition-all duration-200"
              >
                <Download className="w-4 h-4 text-muted-foreground" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Verified Social & Verification Badges */}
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
                  className="w-9 h-9 rounded-xl glass border border-border hover:border-primary/40 grid place-items-center text-muted-foreground hover:text-foreground transition-all duration-200"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href="https://www.linkedin.com/in/jannat-amila-rahman/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl glass border border-border hover:border-primary/40 grid place-items-center text-muted-foreground hover:text-foreground transition-all duration-200"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a
                  href="mailto:jannatrahman1290@gmail.com"
                  className="w-9 h-9 rounded-xl glass border border-border hover:border-primary/40 grid place-items-center text-muted-foreground hover:text-foreground transition-all duration-200"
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

          {/* Right Column: Layered Editorial Portrait & Architecture Matrix */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-tr from-primary/30 to-secondary/30 blur-2xl opacity-60 pointer-events-none" />

              {/* Main Photo Card */}
              <div className="relative rounded-3xl overflow-hidden glass border border-white/10 shadow-elevation">
                {/* Header Bar */}
                <div className="px-5 py-3 border-b border-border/80 flex items-center justify-between bg-card/40">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    amila.fullstack.ts
                  </span>
                  <div className="w-2 h-2 rounded-full bg-primary/40" />
                </div>

                {/* Portrait */}
                <div className="relative aspect-[4/4.5] overflow-hidden group">
                  <Image
                    src={heroAvatar}
                    alt="Jannat Amila Rahman - Full-Stack Developer"
                    priority
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />

                  {/* Bottom Portrait Tag */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl glass-card border border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-foreground">
                        Amila Rahman
                      </div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        Next.js • TypeScript • Node.js
                      </div>
                    </div>
                    <span className="px-2 py-1 rounded-md bg-primary/15 text-primary border border-primary/30 font-mono text-[10px] font-medium">
                      Full-Stack
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Architectural Card 1: System Spec */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="hidden sm:flex absolute -bottom-6 -left-6 px-4 py-3 rounded-2xl glass-card border border-border shadow-card items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider">
                    Core Architecture
                  </div>
                  <div className="text-xs font-semibold text-foreground">
                    RBAC, REST &amp; State Consistency
                  </div>
                </div>
              </motion.div>

              {/* Floating Architectural Card 2: Spotlight */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="hidden sm:flex absolute -top-4 -right-4 px-3.5 py-2.5 rounded-2xl glass-card border border-border shadow-card items-center gap-2.5"
              >
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <div className="text-xs font-medium text-foreground">
                  Featured: <span className="text-primary font-semibold">Trustora Bank</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
