"use client";

import { motion } from "motion/react";
import {
  ShieldCheck,
  Code2,
  Database,
  Layers,
  Sparkles,
  GitBranch,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const milestones = [
  {
    phase: "Recent Focus",
    title: "FinTech Engineering & Production RBAC Architecture",
    anchor: "Trustora Bank",
    anchorLink: "https://trustora-bank.vercel.app/",
    description:
      "Architected a centralized digital banking management platform with Next.js, TypeScript, and MongoDB. Focused on designing role-based dashboards (Admin, Manager, Customer), funds transfer workflows, loan request processing, and financial analytics with Recharts.",
    highlights: [
      "Role-Based Access Control (RBAC)",
      "Redux Toolkit Centralized State",
      "Financial Transaction Security",
      "MongoDB Schema Optimization",
    ],
  },
  {
    phase: "Architecture Expansion",
    title: "Type-Safe Full-Stack Systems & Query Optimization",
    anchor: "DriveMart",
    anchorLink: "https://typescript-car-marketplace-client.vercel.app/",
    description:
      "Transitioned to full-stack TypeScript across both client and server repositories. Built an advanced automotive marketplace with multi-criteria compound filtering, server-side pagination, and real-time analytics aggregation.",
    highlights: [
      "End-to-End TypeScript Contracts",
      "Compound Database Indexing",
      "Dual-Repository Architecture",
      "Type-Safe REST APIs",
    ],
  },
  {
    phase: "Platform Coordination",
    title: "Role-Driven Workflows & Community Platforms",
    anchor: "BloodBridge",
    anchorLink: "https://blood-bridge-client-five.vercel.app/",
    description:
      "Engineered a critical full-stack blood donation platform connecting donors, recipients, and volunteers. Implemented multi-step request handling, volunteer verification workflows, and secure Stripe payment processing for donations.",
    highlights: [
      "Multi-Role Volunteer System",
      "Stripe Payment Processing",
      "Multi-Step Request Workflows",
      "Express.js & MongoDB Backend",
    ],
  },
  {
    phase: "Modern Auth & Booking",
    title: "Better Auth Integration & Dynamic Reservations",
    anchor: "BeautyVault & StudyNook",
    anchorLink: "https://studynook.vercel.app/",
    description:
      "Integrated Better Auth for modern session management. Developed time-slot reservation algorithms and conflict handling for student study spaces, alongside animated e-commerce catalog interfaces.",
    highlights: [
      "Better Auth Session Management",
      "Time-Slot Conflict Prevention",
      "E-Commerce Cart State",
      "Tailwind UI Polishing",
    ],
  },
  {
    phase: "Foundational Engineering",
    title: "Interactive Component Architectures & DOM Performance",
    anchor: "SkillSphere & Web Applications",
    anchorLink: "https://skill-sphere-kappa.vercel.app/",
    description:
      "Built core expertise in component-driven frontend architecture, responsive layouts, API caching, debounce mechanisms for search inputs, and accessible design principles.",
    highlights: [
      "React Component Systems",
      "Semantic HTML & A11y",
      "REST API Data Fetching",
      "CSS Architecture & Responsive Design",
    ],
  },
];

export function Journey() {
  return (
    <section id="journey" className="py-28 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              03 / Progression &amp; Milestones
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Engineering journey &amp;{" "}
              <span className="text-gradient-primary">technical growth.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md font-normal leading-relaxed">
            A verified trajectory of practical engineering breakthroughs—scaling from modular frontend interfaces to complex, type-safe full-stack platforms.
          </p>
        </div>

        {/* Editorial Timeline */}
        <div className="relative border-l border-border/80 ml-3 sm:ml-6 pl-6 sm:pl-10 space-y-12">
          {milestones.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative group"
            >
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-background border-2 border-primary group-hover:scale-125 group-hover:bg-primary transition-all duration-300 shadow-sm" />

              {/* Milestone Card */}
              <div className="p-6 sm:p-7 rounded-3xl glass-card border border-border group-hover:border-primary/40 transition-all duration-300 shadow-sm hover:shadow-card">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[11px] text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                    {item.phase}
                  </span>

                  {item.anchor && (
                    <a
                      href={item.anchorLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span>Key Platform: {item.anchor}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-normal">
                  {item.description}
                </p>

                {/* Highlights Pills */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-border/60">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground bg-muted/60 px-2.5 py-1 rounded-lg border border-border"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
