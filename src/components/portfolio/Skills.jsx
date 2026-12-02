"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiRedux,
  SiFramer,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiPostman,
  SiFigma,
  SiVercel,
  SiNetlify,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import {
  Layers,
  Server,
  KeyRound,
  ShieldCheck,
  Database,
  Code2,
  Cpu,
  Wrench,
  Sparkles,
  GitBranch,
  ArrowRight,
} from "lucide-react";

const LAYER_THEMES = {
  frontend: {
    id: "frontend",
    code: "01",
    label: "Frontend",
    subtitle: "Client Interface & UI",
    icon: Code2,
    accent: "#5B8CFF",
    badgeClass: "bg-[#5B8CFF]/15 text-[#5B8CFF] border-[#5B8CFF]/30",
    ringClass: "border-[#5B8CFF]/50 shadow-[0_0_24px_-6px_rgba(91,140,255,0.45)]",
    dotClass: "bg-[#5B8CFF]",
  },
  backend: {
    id: "backend",
    code: "02",
    label: "Backend",
    subtitle: "Server Runtime & APIs",
    icon: Cpu,
    accent: "#9B7BFF",
    badgeClass: "bg-[#9B7BFF]/15 text-[#9B7BFF] border-[#9B7BFF]/30",
    ringClass: "border-[#9B7BFF]/50 shadow-[0_0_24px_-6px_rgba(155,123,255,0.45)]",
    dotClass: "bg-[#9B7BFF]",
  },
  database: {
    id: "database",
    code: "03",
    label: "Database & Auth",
    subtitle: "Persistence & Identity",
    icon: Database,
    accent: "#42D9E8",
    badgeClass: "bg-[#42D9E8]/15 text-[#42D9E8] border-[#42D9E8]/30",
    ringClass: "border-[#42D9E8]/50 shadow-[0_0_24px_-6px_rgba(66,217,232,0.45)]",
    dotClass: "bg-[#42D9E8]",
  },
  tools: {
    id: "tools",
    code: "04",
    label: "Tools & Deployment",
    subtitle: "Workflow & Delivery",
    icon: Wrench,
    accent: "#34D399",
    badgeClass: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    ringClass: "border-emerald-400/50 shadow-[0_0_24px_-6px_rgba(52,211,153,0.45)]",
    dotClass: "bg-emerald-400",
  },
};

const TECHNOLOGIES = [
  // Frontend
  {
    id: "react",
    name: "React",
    layer: "frontend",
    icon: SiReact,
    color: "#61DAFB",
    desc: "Component-driven UI architectures, custom hooks, and predictable render lifecycles.",
    connections: ["nextjs", "typescript", "redux", "tailwind", "motion"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    layer: "frontend",
    icon: SiNextdotjs,
    mono: true,
    desc: "App Router, Server Components, SSR, and optimized full-stack production builds.",
    connections: ["react", "typescript", "rest", "betterauth", "mongodb", "vercel"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    layer: "frontend",
    icon: SiTypescript,
    color: "#3178C6",
    desc: "End-to-end static typing across client UI, API payloads, and database models.",
    connections: ["nextjs", "react", "nodejs", "express", "postgresql", "mongodb"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    layer: "frontend",
    icon: SiJavascript,
    color: "#F7DF1E",
    desc: "ES6+ asynchronous patterns, closures, event handling, and browser APIs.",
    connections: ["react", "nodejs", "express", "html5", "css3"],
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    layer: "frontend",
    icon: SiTailwindcss,
    color: "#06B6D4",
    desc: "Responsive utility-first design systems, dark/light themes, and layout precision.",
    connections: ["nextjs", "react", "heroui", "css3", "figma"],
  },
  {
    id: "heroui",
    name: "HeroUI",
    layer: "frontend",
    icon: Layers,
    color: "#A855F7",
    desc: "Accessible React UI component primitives with consistent theming and keyboard support.",
    connections: ["react", "tailwind", "nextjs", "motion"],
  },
  {
    id: "redux",
    name: "Redux Toolkit",
    layer: "frontend",
    icon: SiRedux,
    color: "#764ABC",
    desc: "Centralized client state management powering multi-step workflows in Trustora Bank.",
    connections: ["react", "typescript", "rest", "nextjs"],
  },
  {
    id: "motion",
    name: "Motion",
    layer: "frontend",
    icon: SiFramer,
    color: "#E10098",
    desc: "Hardware-accelerated layout transitions, scroll reveals, and interactive gestures.",
    connections: ["react", "nextjs", "tailwind", "heroui"],
  },
  {
    id: "html5",
    name: "HTML5",
    layer: "frontend",
    icon: SiHtml5,
    color: "#E34F26",
    desc: "Semantic document structure, landmarks, forms, and accessible web markup.",
    connections: ["css3", "javascript", "react"],
  },
  {
    id: "css3",
    name: "CSS3",
    layer: "frontend",
    icon: SiCss,
    color: "#1572B6",
    desc: "Modern Grid, Flexbox, custom properties, keyframe animations, and fluid typography.",
    connections: ["html5", "tailwind", "javascript", "figma"],
  },

  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    layer: "backend",
    icon: SiNodedotjs,
    color: "#339933",
    desc: "Event-driven server runtime handling concurrent API requests and backend services.",
    connections: ["express", "rest", "typescript", "mongodb", "postgresql"],
  },
  {
    id: "express",
    name: "Express.js",
    layer: "backend",
    icon: SiExpress,
    mono: true,
    desc: "Modular REST routing, custom middleware pipelines, and structured error handling.",
    connections: ["nodejs", "rest", "jwt", "rbac", "mongodb", "postman"],
  },
  {
    id: "rest",
    name: "REST APIs",
    layer: "backend",
    icon: Server,
    color: "#42D9E8",
    desc: "Clean resource endpoints, payload validation, and predictable HTTP response contracts.",
    connections: ["nextjs", "express", "redux", "postman", "mongodb", "postgresql"],
  },
  {
    id: "betterauth",
    name: "Better Auth",
    layer: "backend",
    icon: KeyRound,
    color: "#F59E0B",
    desc: "Modern TypeScript-first authentication, session handling, and role protection.",
    connections: ["nextjs", "rbac", "mongodb", "postgresql"],
  },
  {
    id: "jwt",
    name: "JWT",
    layer: "backend",
    icon: SiJsonwebtokens,
    color: "#FB015B",
    desc: "Stateless signed token verification for authenticated routes and API security.",
    connections: ["express", "rbac", "rest", "nodejs"],
  },
  {
    id: "rbac",
    name: "RBAC",
    layer: "backend",
    icon: ShieldCheck,
    color: "#9B7BFF",
    desc: "Multi-tier role permissions separating Admin, Manager, Donor, and Customer scopes.",
    connections: ["betterauth", "jwt", "express", "nextjs", "mongodb"],
  },

  // Database & Authentication
  {
    id: "mongodb",
    name: "MongoDB",
    layer: "database",
    icon: SiMongodb,
    color: "#47A248",
    desc: "Document schemas, compound indexes, and aggregation pipelines for production data.",
    connections: ["nodejs", "express", "nextjs", "betterauth", "rbac"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    layer: "database",
    icon: SiPostgresql,
    color: "#4169E1",
    desc: "Relational data modeling, ACID transactions, and structured query integrity.",
    connections: ["sql", "typescript", "nodejs", "betterauth", "rest"],
  },
  {
    id: "mysql",
    name: "MySQL",
    layer: "database",
    icon: SiMysql,
    color: "#4479A1",
    desc: "Structured relational tables, joins, and reliable transactional storage.",
    connections: ["sql", "nodejs", "rest"],
  },
  {
    id: "firebase",
    name: "Firebase",
    layer: "database",
    icon: SiFirebase,
    color: "#FFCA28",
    desc: "Cloud authentication, Firestore real-time sync, and rapid media hosting.",
    connections: ["react", "nextjs", "javascript"],
  },
  {
    id: "sql",
    name: "SQL",
    layer: "database",
    icon: Database,
    color: "#42D9E8",
    desc: "Relational queries, joins, constraints, and normalized schema design.",
    connections: ["postgresql", "mysql", "rest"],
  },

  // Tools & Deployment
  {
    id: "git",
    name: "Git",
    layer: "tools",
    icon: SiGit,
    color: "#F05032",
    desc: "Clean commit histories, feature branching, and conflict-free collaboration.",
    connections: ["github", "vscode", "vercel"],
  },
  {
    id: "github",
    name: "GitHub",
    layer: "tools",
    icon: SiGithub,
    mono: true,
    desc: "Dual client/server repositories, issue tracking, and automated deployment triggers.",
    connections: ["git", "vercel", "netlify"],
  },
  {
    id: "vscode",
    name: "VS Code",
    layer: "tools",
    icon: VscVscode,
    color: "#007ACC",
    desc: "Primary TypeScript & Next.js workbench with ESLint, Prettier, and debugging.",
    connections: ["typescript", "git", "nextjs"],
  },
  {
    id: "postman",
    name: "Postman",
    layer: "tools",
    icon: SiPostman,
    color: "#FF6C37",
    desc: "Testing REST API contracts, auth headers, and database response payloads.",
    connections: ["rest", "express", "jwt", "nodejs"],
  },
  {
    id: "figma",
    name: "Figma",
    layer: "tools",
    icon: SiFigma,
    color: "#F24E1E",
    desc: "Translating visual hierarchies, spacing systems, and typography into clean code.",
    connections: ["tailwind", "css3", "motion"],
  },
  {
    id: "vercel",
    name: "Vercel",
    layer: "tools",
    icon: SiVercel,
    mono: true,
    desc: "Zero-config production edge deployments and preview builds for Next.js apps.",
    connections: ["nextjs", "github", "git"],
  },
  {
    id: "netlify",
    name: "Netlify",
    layer: "tools",
    icon: SiNetlify,
    color: "#00C7B7",
    desc: "Automated static and frontend builds with instant branch previews.",
    connections: ["react", "github", "html5"],
  },
];

function SignalBridge({ fromColor, toColor, active, prefersReducedMotion }) {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex flex-col items-center justify-center w-10 shrink-0 self-stretch py-10 relative"
    >
      <svg
        viewBox="0 0 40 240"
        fill="none"
        className="w-full h-full max-h-[260px] overflow-visible"
      >
        <defs>
          <linearGradient id={`grad-${fromColor}-${toColor}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={fromColor} stopOpacity={active ? 0.9 : 0.35} />
            <stop offset="100%" stopColor={toColor} stopOpacity={active ? 0.9 : 0.35} />
          </linearGradient>
        </defs>

        {/* Orthogonal circuit connectors */}
        <path
          d="M 0 40 C 20 40, 20 75, 40 75"
          stroke={`url(#grad-${fromColor}-${toColor})`}
          strokeWidth={active ? "1.75" : "1.25"}
          strokeDasharray="4 4"
        />
        <path
          d="M 0 120 L 40 120"
          stroke={`url(#grad-${fromColor}-${toColor})`}
          strokeWidth={active ? "2" : "1.5"}
        />
        <path
          d="M 0 200 C 20 200, 20 165, 40 165"
          stroke={`url(#grad-${fromColor}-${toColor})`}
          strokeWidth={active ? "1.75" : "1.25"}
          strokeDasharray="4 4"
        />

        {/* Animated signal pulses */}
        {!prefersReducedMotion && (
          <>
            <motion.circle
              r="3"
              fill={fromColor}
              initial={{ cx: 0, cy: 120, opacity: 0.4 }}
              animate={{
                cx: [0, 40],
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              r="2.5"
              fill={toColor}
              initial={{ cx: 40, cy: 120, opacity: 0.4 }}
              animate={{
                cx: [40, 0],
                opacity: [0.2, 0.9, 0.2],
              }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              }}
            />
          </>
        )}
      </svg>
    </div>
  );
}

export function Skills() {
  const [activeLayer, setActiveLayer] = useState("all");
  const [selectedTechId, setSelectedTechId] = useState("nextjs");
  const [hoveredTechId, setHoveredTechId] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const inspectedId = hoveredTechId || selectedTechId;
  const inspectedTech =
    TECHNOLOGIES.find((t) => t.id === inspectedId) || TECHNOLOGIES[1];
  const inspectedLayerTheme = LAYER_THEMES[inspectedTech.layer];

  const isHighlighted = (tech) => {
    if (hoveredTechId) {
      if (tech.id === hoveredTechId) return true;
      const hoveredObj = TECHNOLOGIES.find((t) => t.id === hoveredTechId);
      return hoveredObj?.connections.includes(tech.id) ?? false;
    }
    if (activeLayer !== "all") {
      return tech.layer === activeLayer;
    }
    return tech.id === selectedTechId || inspectedTech.connections.includes(tech.id);
  };

  const isDirectFocus = (tech) => tech.id === inspectedId;

  const isDimmed = (tech) => {
    if (hoveredTechId) {
      return !isHighlighted(tech);
    }
    if (activeLayer !== "all") {
      return tech.layer !== activeLayer;
    }
    return false;
  };

  const renderLayerColumn = (layerKey, delayIndex) => {
    const theme = LAYER_THEMES[layerKey];
    const LayerIcon = theme.icon;
    const layerTechs = TECHNOLOGIES.filter((t) => t.layer === layerKey);
    const layerFocused = activeLayer === layerKey;

    return (
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          duration: 0.5,
          delay: delayIndex * 0.08,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`rounded-2xl glass border transition-all duration-300 p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden ${
          layerFocused
            ? theme.ringClass
            : activeLayer !== "all"
            ? "border-border/60 opacity-50"
            : "border-border hover:border-primary/30"
        }`}
      >
        {/* Top Accent Strip */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${theme.accent}, transparent)`,
            opacity: layerFocused ? 0.95 : 0.45,
          }}
        />

        <div>
          {/* Interactive Layer Header */}
          <button
            type="button"
            onClick={() =>
              setActiveLayer((prev) => (prev === layerKey ? "all" : layerKey))
            }
            className="w-full flex items-center justify-between gap-2 mb-4 pb-3 border-b border-border/70 text-left group cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl glass border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                style={{ color: theme.accent }}
              >
                <LayerIcon className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className="font-mono text-[10px] font-bold"
                    style={{ color: theme.accent }}
                  >
                    {theme.code}
                  </span>
                  <h3 className="text-sm font-bold text-foreground tracking-tight">
                    {theme.label}
                  </h3>
                </div>
                <span className="font-mono text-[10px] text-muted-foreground block">
                  {theme.subtitle}
                </span>
              </div>
            </div>

            <span className="font-mono text-[10px] px-2 py-0.5 rounded-md bg-muted/70 text-muted-foreground border border-border">
              {layerTechs.length}
            </span>
          </button>

          {/* Technology Nodes */}
          <div className="flex flex-wrap gap-2">
            {layerTechs.map((tech) => {
              const Icon = tech.icon;
              const focused = isDirectFocus(tech);
              const linked = isHighlighted(tech) && !focused;
              const dimmed = isDimmed(tech);

              return (
                <button
                  key={tech.id}
                  type="button"
                  onMouseEnter={() => setHoveredTechId(tech.id)}
                  onMouseLeave={() => setHoveredTechId(null)}
                  onFocus={() => setSelectedTechId(tech.id)}
                  onClick={() => setSelectedTechId(tech.id)}
                  className={`group/node inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer ${
                    focused
                      ? "bg-card border-primary/70 text-foreground shadow-sm scale-[1.03]"
                      : linked
                      ? "bg-muted/80 border-primary/40 text-foreground"
                      : dimmed
                      ? "bg-muted/25 border-border/50 text-muted-foreground opacity-45"
                      : "bg-muted/40 border-border text-foreground/90 hover:border-primary/40 hover:bg-muted/75"
                  }`}
                  style={
                    focused
                      ? {
                          borderColor: theme.accent,
                          boxShadow: `0 0 18px -6px ${theme.accent}66`,
                        }
                      : undefined
                  }
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover/node:scale-110 ${
                      tech.mono ? "text-foreground" : ""
                    }`}
                    style={tech.mono ? undefined : { color: tech.color }}
                  />
                  <span className="tracking-tight">{tech.name}</span>
                  {(focused || linked) && (
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: theme.accent }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              02 / Technical Ecosystem
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Interactive stack{" "}
              <span className="text-gradient-primary">architecture.</span>
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground max-w-md font-normal leading-relaxed">
            Hover or tap any node to trace how client interfaces, server security, databases, and deployment tools connect across my full-stack systems.
          </p>
        </motion.div>

        {/* Category Filter Strip */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => setActiveLayer("all")}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer border ${
              activeLayer === "all"
                ? "bg-foreground text-background border-transparent font-semibold shadow-sm"
                : "glass border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Full Ecosystem ({TECHNOLOGIES.length})
          </button>

          {Object.values(LAYER_THEMES).map((layer) => {
            const active = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                onClick={() =>
                  setActiveLayer((prev) => (prev === layer.id ? "all" : layer.id))
                }
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer border ${
                  active
                    ? "glass-card text-foreground font-semibold"
                    : "glass border-border text-muted-foreground hover:text-foreground"
                }`}
                style={
                  active
                    ? {
                        borderColor: layer.accent,
                        boxShadow: `0 0 18px -6px ${layer.accent}55`,
                      }
                    : undefined
                }
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: layer.accent }}
                />
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>

        {/* Architectural Topology Canvas */}
        <div className="rounded-3xl glass-card border border-border p-4 sm:p-6 lg:p-8 relative overflow-hidden shadow-elevation">
          {/* Subtle Architectural Blueprint Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 grid-pattern opacity-45 pointer-events-none"
          />

          <div className="relative z-10 space-y-5">
            {/* Upper 3 Connected Strata: Frontend -> Backend -> Database & Auth */}
            <div className="flex flex-col lg:flex-row items-stretch gap-4 lg:gap-0">
              <div className="flex-1 min-w-0">
                {renderLayerColumn("frontend", 0)}
              </div>

              <SignalBridge
                fromColor="#5B8CFF"
                toColor="#9B7BFF"
                active={
                  activeLayer === "all" ||
                  activeLayer === "frontend" ||
                  activeLayer === "backend"
                }
                prefersReducedMotion={prefersReducedMotion}
              />

              <div className="flex-1 min-w-0">
                {renderLayerColumn("backend", 1)}
              </div>

              <SignalBridge
                fromColor="#9B7BFF"
                toColor="#42D9E8"
                active={
                  activeLayer === "all" ||
                  activeLayer === "backend" ||
                  activeLayer === "database"
                }
                prefersReducedMotion={prefersReducedMotion}
              />

              <div className="flex-1 min-w-0">
                {renderLayerColumn("database", 2)}
              </div>
            </div>

            {/* Subtle Vertical Signal Bus Taps to Foundation Rail */}
            <div
              aria-hidden="true"
              className="hidden lg:grid grid-cols-3 gap-12 px-16 -my-2"
            >
              {["#5B8CFF", "#9B7BFF", "#42D9E8"].map((col, idx) => (
                <div key={idx} className="flex justify-center h-5">
                  <div
                    className="w-px h-full"
                    style={{
                      background: `linear-gradient(to bottom, ${col}66, rgba(52,211,153,0.45))`,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Bottom Foundation Stratum: Tools & Deployment */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-2xl glass border transition-all duration-300 p-4 sm:p-5 relative overflow-hidden ${
                activeLayer === "tools"
                  ? LAYER_THEMES.tools.ringClass
                  : activeLayer !== "all"
                  ? "border-border/60 opacity-50"
                  : "border-border hover:border-emerald-400/35"
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #34D399, transparent)",
                  opacity: activeLayer === "tools" ? 0.95 : 0.45,
                }}
              />

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Foundation Label */}
                <button
                  type="button"
                  onClick={() =>
                    setActiveLayer((prev) =>
                      prev === "tools" ? "all" : "tools"
                    )
                  }
                  className="flex items-center gap-2.5 text-left group cursor-pointer shrink-0"
                >
                  <div className="w-8 h-8 rounded-xl glass border border-white/10 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-emerald-400">
                        04
                      </span>
                      <h3 className="text-sm font-bold text-foreground tracking-tight">
                        Tools &amp; Deployment
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground block">
                      Workflow &amp; Edge Delivery
                    </span>
                  </div>
                </button>

                {/* Foundation Tech Nodes */}
                <div className="flex flex-wrap items-center gap-2">
                  {TECHNOLOGIES.filter((t) => t.layer === "tools").map(
                    (tech) => {
                      const Icon = tech.icon;
                      const focused = isDirectFocus(tech);
                      const linked = isHighlighted(tech) && !focused;
                      const dimmed = isDimmed(tech);

                      return (
                        <button
                          key={tech.id}
                          type="button"
                          onMouseEnter={() => setHoveredTechId(tech.id)}
                          onMouseLeave={() => setHoveredTechId(null)}
                          onFocus={() => setSelectedTechId(tech.id)}
                          onClick={() => setSelectedTechId(tech.id)}
                          className={`group/node inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all duration-200 cursor-pointer ${
                            focused
                              ? "bg-card border-emerald-400 text-foreground shadow-sm scale-[1.03]"
                              : linked
                              ? "bg-muted/80 border-emerald-400/40 text-foreground"
                              : dimmed
                              ? "bg-muted/25 border-border/50 text-muted-foreground opacity-45"
                              : "bg-muted/40 border-border text-foreground/90 hover:border-emerald-400/40 hover:bg-muted/75"
                          }`}
                        >
                          <Icon
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 group-hover/node:scale-110 ${
                              tech.mono ? "text-foreground" : ""
                            }`}
                            style={tech.mono ? undefined : { color: tech.color }}
                          />
                          <span className="tracking-tight">{tech.name}</span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>
            </motion.div>

            {/* Docked Live Architecture Inspector Strip */}
            <div className="rounded-2xl bg-background/70 border border-border px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 min-h-[84px]">
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <div
                  className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center shrink-0"
                  style={{
                    boxShadow: `0 0 20px -6px ${inspectedLayerTheme.accent}55`,
                  }}
                >
                  {(() => {
                    const ActiveIcon = inspectedTech.icon;
                    return (
                      <ActiveIcon
                        className={`w-5 h-5 ${
                          inspectedTech.mono ? "text-foreground" : ""
                        }`}
                        style={
                          inspectedTech.mono
                            ? undefined
                            : { color: inspectedTech.color }
                        }
                      />
                    );
                  })()}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <span className="text-sm font-bold text-foreground">
                      {inspectedTech.name}
                    </span>
                    <span
                      className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${inspectedLayerTheme.badgeClass}`}
                    >
                      {inspectedLayerTheme.label}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {inspectedTech.desc}
                  </p>
                </div>
              </div>

              {/* Connected Ecosystem Peers */}
              <div className="flex items-center gap-1.5 flex-wrap shrink-0 lg:justify-end">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mr-1 flex items-center gap-1">
                  <GitBranch className="w-3 h-3 text-primary" />
                  Connects:
                </span>
                {inspectedTech.connections.slice(0, 4).map((peerId) => {
                  const peer = TECHNOLOGIES.find((t) => t.id === peerId);
                  if (!peer) return null;
                  return (
                    <button
                      key={peer.id}
                      type="button"
                      onClick={() => setSelectedTechId(peer.id)}
                      onMouseEnter={() => setHoveredTechId(peer.id)}
                      onMouseLeave={() => setHoveredTechId(null)}
                      className="font-mono text-[10px] px-2 py-1 rounded-lg bg-muted/60 hover:bg-primary/15 text-foreground/85 hover:text-primary border border-border hover:border-primary/40 transition-colors cursor-pointer"
                    >
                      {peer.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
