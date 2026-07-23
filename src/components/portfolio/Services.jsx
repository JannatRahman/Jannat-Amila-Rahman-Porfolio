"use client";
import { motion } from "motion/react";
import { Code, Layout, Smartphone, Rocket, Bug, Plug, Gauge, Sparkles, ArrowUpRight } from "lucide-react";

const services = [
  { icon: Code, title: "Web Development", desc: "End-to-end web apps with modern stacks — from database to UI." },
  { icon: Layout, title: "Frontend Development", desc: "Pixel-perfect, accessible React & Next.js interfaces." },
  { icon: Smartphone, title: "Responsive Design", desc: "Sites that feel native on every screen size and device." },
  { icon: Rocket, title: "Landing Pages", desc: "High-converting landing pages built for speed and clarity." },
  { icon: Sparkles, title: "Portfolio Sites", desc: "Premium portfolio experiences that get you hired." },
  { icon: Bug, title: "Bug Fixing", desc: "Diagnosing and squashing tricky issues in existing codebases." },
  { icon: Gauge, title: "Performance", desc: "Core Web Vitals tuning, bundle optimization, lazy loading." },
  { icon: Plug, title: "API Integration", desc: "REST, GraphQL, third-party services — wired up cleanly." },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 40, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
};

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <span className="text-primary font-semibold tracking-[0.2em] text-sm uppercase">What I Offer</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Services <span className="text-gradient-primary">designed to ship</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            From concept to deployment — full-stack solutions tailored to your needs.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={item}
              className="group relative glass rounded-2xl p-7 border border-white/5 overflow-hidden hover-lift"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center mb-5 glow-subtle group-hover:glow transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                >
                  Learn more <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
