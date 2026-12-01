"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiFirebase,
  SiGit,
  SiGithub,
  SiFramer,
  SiFigma,
  SiRedux,
  SiVercel,
  SiPostman,
} from "react-icons/si";
import {
  Server,
  Database,
  Lock,
  Layers,
  BarChart3,
  ShieldCheck,
  Cpu,
  KeyRound,
  CheckCircle2,
  Sparkles,
  Terminal,
  Code2,
  Wrench,
} from "lucide-react";

const categories = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    icon: Code2,
    badge: "Client Layer",
    summary:
      "Crafting responsive, accessible, and performant user interfaces with component-driven architectures, modern state workflows, and motion design.",
    skills: [
      {
        name: "Next.js",
        featured: true,
        icon: SiNextdotjs,
        color: "#5B8CFF",
        role: "App Router, SSR, Server Components & Static Prerendering",
        details: "Core framework for Trustora Bank and BloodBridge, optimizing Core Web Vitals.",
      },
      {
        name: "React.js",
        featured: true,
        icon: SiReact,
        color: "#61DAFB",
        role: "Component Systems & Custom Hook Architectures",
        details: "Building declarative interfaces with reusable primitives and optimized render lifecycles.",
      },
      {
        name: "TypeScript",
        featured: true,
        icon: SiTypescript,
        color: "#3178C6",
        role: "Strict Typing & Full-Stack Interface Contracts",
        details: "Eliminates runtime exceptions in financial models and complex car marketplace queries.",
      },
      {
        name: "Tailwind CSS",
        featured: false,
        icon: SiTailwindcss,
        color: "#06B6D4",
        role: "Design Systems & Adaptive Layouts",
        details: "Utility-first CSS with dark/light themes and fluid responsive breakpoints.",
      },
      {
        name: "Redux Toolkit",
        featured: false,
        icon: SiRedux,
        color: "#9B7BFF",
        role: "Centralized Global State Management",
        details: "Powers complex client-side transaction flows in Trustora Bank.",
      },
      {
        name: "Motion (Framer)",
        featured: false,
        icon: SiFramer,
        color: "#E10098",
        role: "Fluid Micro-Interactions & Layout Transitions",
        details: "Crafting intentional layout animations that respect reduced motion.",
      },
      {
        name: "Recharts",
        featured: false,
        icon: BarChart3,
        color: "#42D9E8",
        role: "Financial & Operational Data Visualizations",
        details: "Interactive analytics charts for banking transactions and marketplace inventory.",
      },
      {
        name: "JavaScript (ES6+)",
        featured: false,
        icon: SiJavascript,
        color: "#F7DF1E",
        role: "Modern ECMAScript Patterns & Asynchronous IO",
        details: "Deep understanding of promises, event loops, DOM APIs, and closures.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    icon: Server,
    badge: "Server Layer",
    summary:
      "Designing resilient RESTful API architectures, custom middleware pipelines, and role-based access controllers with Node.js and Express.",
    skills: [
      {
        name: "Node.js",
        featured: true,
        icon: SiNodedotjs,
        color: "#339933",
        role: "Asynchronous Server-Side Runtime",
        details: "Event-driven architecture handling concurrent API requests and service coordination.",
      },
      {
        name: "Express.js",
        featured: true,
        icon: SiExpress,
        color: "#5B8CFF",
        role: "REST API Framework & Middleware Routing",
        details: "Modular routing, error-handling middleware, and token verification pipelines.",
      },
      {
        name: "REST API Architecture",
        featured: true,
        icon: Server,
        color: "#42D9E8",
        role: "Structured Endpoints & Payload Validation",
        details: "Predictable HTTP status codes, schema validation, and structured JSON payloads.",
      },
      {
        name: "Role-Based Access Control",
        featured: false,
        icon: ShieldCheck,
        color: "#9B7BFF",
        role: "Multi-Tier Authorization Guards",
        details: "Granular access security for Admins, Managers, and Users in production platforms.",
      },
    ],
  },
  {
    id: "database",
    title: "Database & Authentication",
    icon: Database,
    badge: "Data & Security",
    summary:
      "Architecting dependable document databases, compound query indexes, and modern session security across critical transactional workflows.",
    skills: [
      {
        name: "MongoDB",
        featured: true,
        icon: SiMongodb,
        color: "#47A248",
        role: "Document Schemas & Aggregation Pipelines",
        details: "Optimized indexing and aggregation for car listings, users, and banking records.",
      },
      {
        name: "Better Auth",
        featured: true,
        icon: KeyRound,
        color: "#F59E0B",
        role: "Modern Session & Identity Management",
        details: "Robust authentication integration in BeautyVault, StudyNook, and Trustora Bank.",
      },
      {
        name: "Firebase",
        featured: false,
        icon: SiFirebase,
        color: "#FFCA28",
        role: "Real-Time Cloud Storage & Services",
        details: "Integrated for rapid asset management, document storage, and quick prototypes.",
      },
      {
        name: "Session Security & JWT",
        featured: false,
        icon: Lock,
        color: "#EC4899",
        role: "Token Encryption & Transaction PIN Verification",
        details: "Safeguards user sessions and prevents duplicate financial transactions.",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools & Deployment",
    icon: Wrench,
    badge: "DevOps & Workflow",
    summary:
      "Maintaining dependable development pipelines, automated edge deployments, design asset inspection, and API contract verification.",
    skills: [
      {
        name: "Git & Version Control",
        featured: true,
        icon: SiGit,
        color: "#F05032",
        role: "Semantic Commits & Branch Strategies",
        details: "Clean commit history, feature branching, and collaborative version control.",
      },
      {
        name: "GitHub",
        featured: true,
        icon: SiGithub,
        color: "#9B7BFF",
        role: "Repository Management & CI/CD Actions",
        details: "Hosting open-source repositories and managing dual client/server architectures.",
      },
      {
        name: "Vercel",
        featured: false,
        icon: SiVercel,
        color: "#5B8CFF",
        role: "Edge Hosting & Continuous Delivery",
        details: "Automated production builds, custom domain routing, and environment secrets.",
      },
      {
        name: "Postman",
        featured: false,
        icon: SiPostman,
        color: "#FF6C37",
        role: "API Endpoint Testing & Mocking",
        details: "Validating API payloads, authentication headers, and response latency.",
      },
      {
        name: "Figma",
        featured: false,
        icon: SiFigma,
        color: "#42D9E8",
        role: "UI/UX Inspection & Design Tokens",
        details: "Translating wireframes, typography tokens, and spacing grids into clean code.",
      },
    ],
  },
];

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("frontend");

  const currentCategory =
    categories.find((c) => c.id === activeCategory) || categories[0];

  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              02 / Technical Ecosystem
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Art-directed stack &amp;{" "}
              <span className="text-gradient-primary">applied skills.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md font-normal leading-relaxed">
            Organized across four architectural pillars with generous spacing, deep technical context, and zero arbitrary percentages.
          </p>
        </div>

        {/* Spacious Category Selector Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {categories.map((c) => {
            const Icon = c.icon;
            const isActive = activeCategory === c.id;
            return (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                className={`p-4 sm:p-5 rounded-2xl transition-all duration-300 text-left flex flex-col justify-between cursor-pointer border ${
                  isActive
                    ? "glass-card border-primary/50 shadow-glow"
                    : "glass border-border hover:border-primary/30 hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {c.skills.length} Techs
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] text-primary block uppercase tracking-wider mb-0.5">
                    {c.badge}
                  </span>
                  <span
                    className={`text-sm sm:text-base font-bold tracking-tight block ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {c.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Category Display Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Category Overview Banner */}
            <div className="p-6 sm:p-8 rounded-3xl glass-card border border-border flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs uppercase text-primary tracking-widest font-semibold">
                    {currentCategory.badge}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">
                    Production Architecture
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
                  {currentCategory.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {currentCategory.summary}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start md:self-center font-mono text-xs text-primary bg-primary/10 px-4 py-2 rounded-xl border border-primary/20 shrink-0">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
                <span>Verified in Production</span>
              </div>
            </div>

            {/* Generously Spaced 2-Column Skill Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {currentCategory.skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className={`p-6 sm:p-7 rounded-3xl glass-card border transition-all duration-300 hover:-translate-y-1 hover:shadow-card group ${
                      skill.featured
                        ? "border-primary/30 hover:border-primary/60 bg-gradient-to-br from-card to-card/60"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <div className="flex items-start gap-5">
                      {/* Generous Tech Icon Container */}
                      <div
                        className="w-14 h-14 rounded-2xl glass border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm"
                        style={{
                          boxShadow: `0 0 25px -8px ${skill.color}40`,
                        }}
                      >
                        <Icon
                          className="w-7 h-7 transition-colors"
                          style={{ color: skill.color }}
                        />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h4 className="text-base sm:text-lg font-bold text-foreground tracking-tight group-hover:text-primary transition-colors">
                            {skill.name}
                          </h4>
                          {skill.featured && (
                            <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30 font-semibold shrink-0">
                              Core
                            </span>
                          )}
                        </div>

                        {/* Architectural Role */}
                        <div className="text-xs sm:text-sm font-medium text-foreground/90 mb-2">
                          {skill.role}
                        </div>

                        {/* Real Project Application */}
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {skill.details}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
