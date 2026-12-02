"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import Image from "next/image";
import {
  Code2,
  Database,
  Layers,
  Cpu,
} from "lucide-react";
import aboutImg from "../../assets/main-about.jpeg";

const pillars = [
  {
    icon: Layers,
    title: "Full-Stack System Architecture",
    description:
      "I design end-to-end web applications where frontend interfaces and backend APIs work in unison. From structured MongoDB schemas to Next.js App Router server components, I prioritize maintainable architectures.",
  },
  {
    icon: Code2,
    title: "Type Safety & Clean Patterns",
    description:
      "Writing type-safe code with TypeScript ensures predictable data flow across client and server boundaries, reducing regressions and making complex systems like banking operations dependable.",
  },
  {
    icon: Database,
    title: "Data Integrity & Security Workflows",
    description:
      "Experience implementing role-based access control (RBAC), Better Auth session management, and transactional safeguards to ensure sensitive operations remain secure and consistent.",
  },
  {
    icon: Cpu,
    title: "Performance & Responsive Craft",
    description:
      "Every interface is built mobile-first with semantic HTML, fluid typography, and deliberate micro-interactions that feel responsive without unnecessary bundle bloat or distractions.",
  },
];

export function About() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section ref={sectionRef} id="about" className="py-24 md:py-28 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Editorial Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              01 / Engineering Background
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Bridging robust backend logic with{" "}
              <span className="text-gradient-primary">refined frontend craft.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md font-normal leading-relaxed">
            A developer passionate about building complete, scalable web applications that solve real-world problems.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Art-Directed Editorial Portrait with Subtle Parallax */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={prefersReducedMotion ? undefined : { y: imageParallaxY }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden glass border border-white/10 shadow-card">
              <div className="relative aspect-[3/4] overflow-hidden group">
                <Image
                  src={aboutImg}
                  alt="Amila Rahman - Full-Stack Developer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                {/* Overlaid Metadata Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-card border border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-foreground">Amila Rahman</span>
                    <span className="font-mono text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      Dhaka, BD
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Focused on full-stack web engineering, API design, and modular UI systems with React &amp; Next.js.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Facts Card */}
            <div className="mt-6 p-5 rounded-2xl glass border border-border space-y-3">
              <div className="font-mono text-[11px] uppercase text-muted-foreground tracking-wider mb-2">
                Engineering Snapshot
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-muted-foreground block text-[11px]">Primary Focus</span>
                  <span className="font-medium text-foreground">Full-Stack Web Apps</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Stack Basis</span>
                  <span className="font-medium text-foreground">TypeScript &amp; MERN</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Key Systems</span>
                  <span className="font-medium text-foreground">FinTech, Portals &amp; RBAC</span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">Availability</span>
                  <span className="font-medium text-emerald-400">Open for Work</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative & Engineering Pillars */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-none"
            >
              <p className="text-base sm:text-lg text-foreground/90 leading-relaxed">
                I am a Full-Stack Web Developer based in Dhaka, Bangladesh, dedicated to building complete, performant digital platforms. My journey centers around understanding how systems operate end-to-end—from how a user interacts with a responsive form to how the database transaction commits with data consistency.
              </p>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mt-4">
                Rather than treating frontend and backend as detached silos, I approach web development holistically. Whether architecting a digital banking system with role-based permissions like <strong className="text-foreground font-semibold">Trustora Bank</strong>, or coordinating life-saving donation requests on <strong className="text-foreground font-semibold">BloodBridge</strong>, I prioritize clean architecture, predictable state, and accessible design.
              </p>
            </motion.div>

            {/* 4 Core Pillars Grid */}
            <div className="grid sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((p, idx) => (
                <motion.div
                  key={p.title}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="p-5 rounded-2xl glass-card border border-border hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-3 group-hover:scale-105 transition-transform">
                    <p.icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1.5 tracking-tight">
                    {p.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {p.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
