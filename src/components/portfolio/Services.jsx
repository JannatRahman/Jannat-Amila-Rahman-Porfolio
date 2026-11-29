"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Code, Layout, Smartphone, Rocket, Bug, Plug, Gauge, Sparkles, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const services = [
  {
    icon: Code,
    title: "Web Development",
    desc: "End-to-end web apps with modern stacks — from database to UI.",
    modalDesc:
      "I build full-stack web applications using React, Next.js, Node.js, and modern databases like MongoDB and Firebase. From user authentication and real-time features to deployment on Vercel or custom infrastructure, I handle the entire development lifecycle. Whether you need an SaaS platform, a dashboard, or a complex data-driven app, I architect scalable solutions that are clean, maintainable, and production-ready.",
  },
  {
    icon: Layout,
    title: "Frontend Development",
    desc: "Pixel-perfect, accessible React & Next.js interfaces.",
    modalDesc:
      "I specialize in crafting responsive, accessible, and visually polished frontend interfaces using React, Next.js, and Tailwind CSS. Every component is built with semantic HTML, keyboard navigation, and screen-reader support in mind. I pay close attention to motion design, micro-interactions, and responsive breakpoints so your product feels premium on every device.",
  },
  {
    icon: Smartphone,
    title: "Responsive Design",
    desc: "Sites that feel native on every screen size and device.",
    modalDesc:
      "I ensure your website looks and works beautifully on phones, tablets, laptops, and ultrawide displays. Using mobile-first CSS strategies, fluid typography, and flexible grid layouts, I craft interfaces that adapt seamlessly. Every interaction is tested across real devices so nothing breaks — no matter how your users reach you.",
  },
  {
    icon: Rocket,
    title: "Landing Pages",
    desc: "High-converting landing pages built for speed and clarity.",
    modalDesc:
      "I design and develop landing pages optimized for conversions — fast load times, clear CTAs, compelling copy hierarchy, and scroll-driven storytelling. Built with Next.js for instant page loads and SEO performance, every page is A/B-testable and analytics-ready. Perfect for product launches, marketing campaigns, or lead generation.",
  },
  {
    icon: Sparkles,
    title: "Portfolio Sites",
    desc: "Premium portfolio experiences that get you hired.",
    modalDesc:
      "I create standout portfolio websites that showcase your work with personality and polish. From smooth scroll animations and interactive project galleries to CMS integration so you can update content yourself — I build portfolios that leave a lasting impression on recruiters, clients, and collaborators.",
  },
  {
    icon: Bug,
    title: "Bug Fixing",
    desc: "Diagnosing and squashing tricky issues in existing codebases.",
    modalDesc:
      "Got a bug you can't track down? I dig into your codebase, trace the root cause, and deliver clean fixes without introducing regressions. Whether it's a race condition, a hydration mismatch, a CSS layout issue, or a failing API call, I methodically diagnose and resolve it — and document what went wrong so it doesn't happen again.",
  },
  {
    icon: Gauge,
    title: "Performance",
    desc: "Core Web Vitals tuning, bundle optimization, lazy loading.",
    modalDesc:
      "I audit your site's performance using Lighthouse, Web Vitals, and real user metrics, then systematically improve load times and interactivity. This includes code splitting, image optimization, font loading strategies, caching headers, and reducing JavaScript payload. The result: faster pages, better SEO rankings, and happier users.",
  },
  {
    icon: Plug,
    title: "API Integration",
    desc: "REST, GraphQL, third-party services — wired up cleanly.",
    modalDesc:
      "I integrate third-party APIs — payment processors, auth providers, analytics, email services, CRMs, and more — into your application with clean, typed abstractions. Whether you need a Stripe checkout flow, a Clerk auth setup, or a custom GraphQL layer on top of multiple data sources, I make sure everything connects reliably and securely.",
  },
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
  const [active, setActive] = useState(null);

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
                <button
                  onClick={() => setActive(s)}
                  className="inline-flex items-center gap-1.5 text-sm text-primary font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 cursor-pointer"
                >
                  Learn more <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="sm:max-w-md glass border border-white/10">
          <DialogHeader>
            <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center mb-2 glow-subtle">
              {active && <active.icon className="w-6 h-6 text-primary-foreground" />}
            </div>
            <DialogTitle className="text-xl font-bold">{active?.title}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed pt-2">
              {active?.modalDesc}
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </section>
  );
}
