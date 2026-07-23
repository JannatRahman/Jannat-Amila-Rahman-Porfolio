"use client";
import { motion } from "motion/react";
import { ArrowUp, Code2, Github, Linkedin, Twitter } from "lucide-react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
};

export function Footer() {
  return (
    <footer className="relative border-t border-border/50 mt-20">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 py-14">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-10 mb-12"
        >
          <motion.div variants={item}>
            <a href="#home" className="flex items-center gap-2.5 mb-5 group">
              <span className="w-9 h-9 rounded-xl bg-gradient-primary grid place-items-center glow-subtle group-hover:glow transition-shadow duration-500">
                <Code2 className="w-5 h-5" />
              </span>
              <span className="font-display font-bold text-lg tracking-tight">Amila.Dev</span>
            </a>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Web Developer crafting modern, performant, and beautiful digital experiences.
            </p>
          </motion.div>

          <motion.div variants={item}>
            <h4 className="font-display font-bold mb-5">Quick Links</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {["About", "Skills", "Services", "Projects", "Contact"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase()}`}
                    className="hover:text-primary transition-colors duration-300 inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 transition-all duration-300 h-px bg-primary overflow-hidden" />
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={item}>
            <h4 className="font-display font-bold mb-5">Connect</h4>
            <div className="flex gap-3 mb-5">
              {[
                { icon: Github, href: "https://github.com/JannatRahman", },
                { icon: Linkedin, href: "https://www.linkedin.com/in/jannat-amila-rahman/" },
                { icon: Twitter, href: "#" },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  target="_blank"
                  rel="noopener noreferrer"
                  href={s.href}
                  className="w-10 h-10 rounded-xl glass grid place-items-center hover:bg-primary/15 hover:border-primary/35 transition-all duration-300 border border-white/5"
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <s.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
            <a
              href="mailto:jannatrahman1290@gmail.com"
              className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              jannatrahman1290@gmail.com
            </a>
          </motion.div>
        </motion.div>

        <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Amila Rahman. Crafted with care.
          </p>
          <motion.a
            href="#home"
            className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 group"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Back to top
            <span className="w-9 h-9 rounded-full bg-gradient-primary grid place-items-center group-hover:-translate-y-1 transition-transform duration-300 glow-subtle group-hover:glow">
              <ArrowUp className="w-4 h-4" />
            </span>
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
