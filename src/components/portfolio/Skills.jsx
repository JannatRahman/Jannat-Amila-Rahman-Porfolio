"use client";
import { motion } from "motion/react";

const techs = [
  "React", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express",
  "MongoDB", "Tailwind CSS", "Firebase", "GraphQL", "Git", "GitHub",
  "Framer Motion", "Figma", "HeroUI", "OpenAI", "DaisyUI", "REST APIs",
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
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden mb-24 py-6"
          style={{ maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)" }}
        >
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <div className="flex gap-4 animate-marquee w-max">
            {[...techs, ...techs].map((t, i) => (
              <div
                key={i}
                className="glass px-7 py-3.5 rounded-2xl whitespace-nowrap text-sm font-medium hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-all duration-300 border border-white/5 cursor-default"
              >
                {t}
              </div>
            ))}
          </div>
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
