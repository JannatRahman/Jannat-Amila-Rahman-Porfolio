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
} from "lucide-react";

const skillCategories = [
  {
    id: "all",
    label: "All Technologies",
  },
  {
    id: "frontend",
    label: "Frontend Development",
  },
  {
    id: "backend",
    label: "Backend Development",
  },
  {
    id: "database",
    label: "Database & Authentication",
  },
  {
    id: "tools",
    label: "Tools & Deployment",
  },
];

const skillsData = [
  // Frontend
  {
    name: "React.js",
    category: "frontend",
    icon: SiReact,
    color: "#61DAFB",
    context: "Component architectures, hooks, custom state management",
  },
  {
    name: "Next.js",
    category: "frontend",
    icon: SiNextdotjs,
    color: "#ffffff",
    context: "App Router, SSR, Server Components & SEO optimization",
  },
  {
    name: "TypeScript",
    category: "frontend",
    icon: SiTypescript,
    color: "#3178C6",
    context: "End-to-end type safety, interfaces, strict API contracts",
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    icon: SiJavascript,
    color: "#F7DF1E",
    context: "Asynchronous workflows, closures, modern ES features",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    icon: SiTailwindcss,
    color: "#06B6D4",
    context: "Responsive design systems, utility patterns, dark mode",
  },
  {
    name: "Redux Toolkit",
    category: "frontend",
    icon: SiRedux,
    color: "#764ABC",
    context: "Complex client state management in Trustora Bank",
  },
  {
    name: "Motion (Framer)",
    category: "frontend",
    icon: SiFramer,
    color: "#E10098",
    context: "Fluid micro-interactions, layout transitions, scroll reveals",
  },
  {
    name: "Recharts",
    category: "frontend",
    icon: BarChart3,
    color: "#22c55e",
    context: "Interactive financial & operational analytics dashboards",
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    icon: SiNodedotjs,
    color: "#339933",
    context: "Server-side runtime, event loop, asynchronous IO",
  },
  {
    name: "Express.js",
    category: "backend",
    icon: SiExpress,
    color: "#e2e8f0",
    context: "REST API routes, custom middlewares, controller patterns",
  },
  {
    name: "RESTful API Architecture",
    category: "backend",
    icon: Server,
    color: "#38bdf8",
    context: "Clean endpoints, payload validation, status code standards",
  },
  {
    name: "Role-Based Access Control",
    category: "backend",
    icon: ShieldCheck,
    color: "#818cf8",
    context: "Granular permissions for Admins, Users, and Volunteers",
  },

  // Database & Auth
  {
    name: "MongoDB",
    category: "database",
    icon: SiMongodb,
    color: "#47A248",
    context: "Document modeling, aggregation pipelines, query indexing",
  },
  {
    name: "Better Auth",
    category: "database",
    icon: KeyRound,
    color: "#f59e0b",
    context: "Modern session authentication & role management",
  },
  {
    name: "Firebase",
    category: "database",
    icon: SiFirebase,
    color: "#FFCA28",
    context: "Real-time storage, Firestore collections, authentication",
  },
  {
    name: "Session Security & JWT",
    category: "database",
    icon: Lock,
    color: "#ec4899",
    context: "Secure token verification, protected routes, PIN security",
  },

  // Tools & Deployment
  {
    name: "Git & Version Control",
    category: "tools",
    icon: SiGit,
    color: "#F05032",
    context: "Branching strategies, semantic commits, code reviews",
  },
  {
    name: "GitHub",
    category: "tools",
    icon: SiGithub,
    color: "#ffffff",
    context: "Repository workflows, CI/CD integrations, open source",
  },
  {
    name: "Vercel",
    category: "tools",
    icon: SiVercel,
    color: "#ffffff",
    context: "Edge deployments, environment configs, automated builds",
  },
  {
    name: "Postman",
    category: "tools",
    icon: SiPostman,
    color: "#FF6C37",
    context: "API endpoint verification, payload testing, mock data",
  },
  {
    name: "Figma",
    category: "tools",
    icon: SiFigma,
    color: "#F24E1E",
    context: "Design inspection, responsive layouts, asset extraction",
  },
];

export function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredSkills =
    activeTab === "all"
      ? skillsData
      : skillsData.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="py-28 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              02 / Technical Ecosystem
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Core technologies &amp;{" "}
              <span className="text-gradient-primary">applied skills.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md font-normal leading-relaxed">
            Real tools and frameworks used across my production projects—organized by architectural domain with zero arbitrary percentages.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-2 border-b border-border/80">
          {skillCategories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveTab(c.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 relative ${
                activeTab === c.id
                  ? "text-foreground font-semibold bg-primary/10 border border-primary/30"
                  : "text-muted-foreground hover:text-foreground glass border border-transparent"
              }`}
            >
              {c.label}
              {activeTab === c.id && (
                <span className="ml-2 font-mono text-[11px] text-primary">
                  (
                  {c.id === "all"
                    ? skillsData.length
                    : skillsData.filter((s) => s.category === c.id).length}
                  )
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="p-5 rounded-2xl glass-card border border-border hover:border-primary/40 transition-all duration-300 group hover:-translate-y-1 hover:shadow-card flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Icon & Tag */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-11 h-11 rounded-xl glass border border-white/10 flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{
                          boxShadow: `0 0 20px -8px ${skill.color}33`,
                        }}
                      >
                        <Icon
                          className="w-5 h-5 transition-colors"
                          style={{ color: skill.color }}
                        />
                      </div>
                      <span className="font-mono text-[10px] uppercase text-muted-foreground bg-muted/60 px-2 py-0.5 rounded-md border border-border">
                        {skill.category}
                      </span>
                    </div>

                    {/* Skill Name */}
                    <h3 className="text-base font-semibold text-foreground tracking-tight mb-2 group-hover:text-primary transition-colors">
                      {skill.name}
                    </h3>

                    {/* Context in project */}
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {skill.context}
                    </p>
                  </div>

                  {/* Bottom Verification Indicator */}
                  <div className="pt-4 mt-4 border-t border-border/60 flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground/80">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>Applied in production</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
