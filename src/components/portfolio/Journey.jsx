"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ShieldCheck,
  Code2,
  Database,
  Layers,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const milestones = [
  {
    step: "01",
    phase: "FinTech Platform",
    title: "Production RBAC & Financial Systems",
    anchor: "Trustora Bank",
    anchorLink: "https://trustora-bank.vercel.app/",
    description:
      "Architected a digital banking system with role-based dashboards (Admin, Manager, Customer), transaction PIN security, and Recharts analytics.",
    tags: ["Next.js", "TypeScript", "Redux", "MongoDB"],
  },
  {
    step: "02",
    phase: "Type Safety",
    title: "Full-Stack TypeScript & Query Indexing",
    anchor: "DriveMart",
    anchorLink: "https://typescript-car-marketplace-client.vercel.app/",
    description:
      "Built an automotive marketplace with end-to-end TypeScript contracts, compound MongoDB indexes, and multi-criteria automotive filtering.",
    tags: ["TypeScript", "Next.js", "Express", "MongoDB"],
  },
  {
    step: "03",
    phase: "Platform Workflows",
    title: "Role Coordination & Stripe Payments",
    anchor: "BloodBridge",
    anchorLink: "https://blood-bridge-client-five.vercel.app/",
    description:
      "Engineered a full-stack blood donation network connecting donors, recipients, and volunteers with donation workflows and Stripe checkout.",
    tags: ["Role Security", "Stripe API", "MERN Stack"],
  },
  {
    step: "04",
    phase: "Modern Auth",
    title: "Better Auth & Dynamic Booking",
    anchor: "BeautyVault & StudyNook",
    anchorLink: "https://studynook.vercel.app/",
    description:
      "Implemented modern Better Auth session management alongside time-slot conflict algorithms for student study room reservations.",
    tags: ["Better Auth", "Booking Logic", "Tailwind"],
  },
  {
    step: "05",
    phase: "UI Engineering",
    title: "Component Architectures & Performance",
    anchor: "SkillSphere & Portfolio",
    anchorLink: "https://skill-sphere-kappa.vercel.app/",
    description:
      "Crafted modular, accessible UI systems with smooth micro-interactions, responsive CSS design tokens, and optimized render cycles.",
    tags: ["React Systems", "A11y", "Motion"],
  },
];

export function Journey() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              04 / Technical Trajectory
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Development <span className="text-gradient-primary">Journey.</span>
            </h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md font-normal leading-relaxed">
            A compact, verified timeline of engineering progression—scaling from modular UI design to complex, type-safe full-stack systems.
          </p>
        </motion.div>

        {/* Compact Horizontal Milestones for Desktop (Scrollable or Connected Grid) */}
        <div className="relative">
          {/* Subtle Horizontal Connecting Track on Large Screens */}
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block absolute top-[28px] left-8 right-8 h-0.5 bg-gradient-to-r from-primary via-secondary to-highlight opacity-35 z-0 origin-left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
            {milestones.map((m, idx) => (
              <motion.div
                key={m.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-5 rounded-3xl glass-card border border-border hover:border-primary/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-card relative"
              >
                <div>
                  {/* Step Header with Node */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-full glass border border-primary/40 text-primary font-mono text-xs font-bold flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 shadow-sm">
                      {m.step}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md border border-border">
                      {m.phase}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors tracking-tight line-clamp-2">
                    {m.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-3">
                    {m.description}
                  </p>
                </div>

                <div>
                  {/* Anchor Project */}
                  <a
                    href={m.anchorLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-primary hover:underline mb-3 group/link"
                  >
                    <span>{m.anchor}</span>
                    <ArrowUpRight className="w-3 h-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </a>

                  {/* Compact Tags */}
                  <div className="flex flex-wrap gap-1 pt-2 border-t border-border/60">
                    {m.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-muted/80 text-muted-foreground border border-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
