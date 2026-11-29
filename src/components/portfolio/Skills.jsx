"use client";
import { motion } from "motion/react";
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiNodedotjs, SiExpress, SiMongodb, SiTailwindcss,
  SiFirebase, SiGraphql, SiGit, SiGithub,
  SiFramer, SiFigma, SiChatbot,
} from "react-icons/si";
import { Layers, Puzzle, Plug } from "lucide-react";

const techs = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#FFFFFF" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
  { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
  { name: "Framer Motion", icon: SiFramer, color: "#BB4BFF" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  { name: "HeroUI", icon: Layers, color: "#A855F7" },
  { name: "OpenAI", icon: SiChatbot, color: "#10A37F" },
  { name: "DaisyUI", icon: Puzzle, color: "#5A0EF8" },
  { name: "REST APIs", icon: Plug, color: "#10B981" },
];

const categories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React / Next.js", level: 99 },
      { name: "JavaScript ES6", level: 99 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 100 },
      { name: "UI / UX Implementation", level: 100 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js / Express", level: 99 },
      { name: "REST & GraphQL APIs", level: 100 },
      { name: "MongoDB / Firebase", level: 100 },
      { name: "Authentication", level: 100 },
    ],
  },
  {
    title: "Tooling",
    icon: "🛠️",
    skills: [
      { name: "Git / GitHub", level: 99 },
      { name: "Deployment / DevOps", level: 99 },
      { name: "HeroUI, DaisyUI", level: 100 },
      { name: "Performance Optimization", level: 100 },
      { name: "SEO Fundamentals", level: 98 },
    ],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
};

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <span className="text-primary font-semibold tracking-[0.2em] text-sm uppercase">Tech Stack</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Skills &amp; <span className="text-gradient-primary">Technologies</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Technologies I work with daily to build exceptional digital products.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap justify-center gap-3 mb-24 max-w-4xl mx-auto"
        >
          {techs.map((t) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.name}
                variants={item}
                className="glass px-5 py-2.5 rounded-xl text-sm font-medium border border-white/5 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-300 cursor-default flex items-center gap-2.5"
              >
                <Icon size={18} style={{ color: t.color }} />
                <span>{t.name}</span>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-6"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.title}
              variants={item}
              className="glass rounded-2xl p-7 hover-lift border border-white/5 group"
            >
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 rounded-xl bg-gradient-primary grid place-items-center text-lg glow-subtle group-hover:glow transition-shadow duration-500">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-gradient-primary">{cat.title}</h3>
              </div>
              <div className="space-y-5">
                {cat.skills.map((s, i) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-sm mb-2.5">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted-foreground text-xs tabular-nums">{s.level}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-muted/60 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.15 + i * 0.08, ease: [0.23, 1, 0.32, 1] }}
                        className="h-full rounded-full bg-gradient-primary relative"
                      >
                        <div className="absolute inset-0 rounded-full bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white/90 shadow-lg shadow-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
