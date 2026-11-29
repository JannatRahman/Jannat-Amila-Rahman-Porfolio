"use client";
import { motion } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Twitter, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroAvatar from "../../assets/main-hero.jpeg";
import Image from "next/image";

const textContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};

const textItem = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
};

const tags = [
  { label: "React", top: "8%", left: "-12%", delay: 0.8, duration: 7 },
  { label: "JavaScript ES6", top: "68%", left: "-16%", delay: 1.0, duration: 8 },
  { label: "Next.js", top: "15%", right: "-12%", delay: 0.9, duration: 6.5 },
  { label: "Node.js", top: "75%", right: "-6%", delay: 1.1, duration: 7.5 },
  { label: "Express.js", top: "45%", left: "-18%", delay: 1.2, duration: 9 },
  { label: "TypeScript", top: "35%", right: "-16%", delay: 1.3, duration: 7 },
];

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-primary/25 blur-[140px] animate-glow-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-[450px] h-[450px] rounded-full bg-secondary/20 blur-[130px] animate-glow-pulse" style={{ animationDelay: "2s" }} />
      <div className="absolute top-2/3 left-1/3 w-[300px] h-[300px] rounded-full bg-primary/10 blur-[100px] animate-glow-pulse" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative">
        <motion.div
          variants={textContainer}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={textItem}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-8 animate-border-glow"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <Sparkles className="w-4 h-4 text-primary" />
            Available for work
          </motion.div>

          <motion.h1 variants={textItem} className="text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.08] mb-6">
            <span className="block text-muted-foreground text-2xl md:text-3xl font-normal mb-3">
              Hi, I&apos;m
            </span>
            <span className="text-gradient">Jannat Amila Rahman</span>
            <span className="block mt-2 text-gradient-primary">Web Developer</span>
          </motion.h1>

          <motion.p variants={textItem} className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
            I craft modern, interactive, and performant web experiences using React, Next.js, Express, and
            cutting-edge tools — turning ideas into pixel-perfect products.
          </motion.p>

          <motion.div variants={textItem} className="flex flex-wrap gap-4 mb-12">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" className="bg-gradient-primary hover:opacity-90 glow-subtle hover:glow transition-all duration-500 rounded-xl group">
                <a rel="noopener noreferrer" href="/projects">
                  View Projects
                  <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </a>
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Button asChild size="lg" variant="outline" className="border-border glass hover:bg-white/5 rounded-xl transition-all duration-300">
                <a
                target="blank" href="https://drive.google.com/file/d/19laPeOXs-VI3IY1a3nak2O9QS0LpMP66/view">
                  <Download className="mr-1.5 w-4 h-4" />
                  Download CV
                </a>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div variants={textItem} className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground font-medium">Follow me</span>
            <div className="h-px w-16 bg-gradient-to-r from-border to-transparent" />
            {[
              { icon: Github, href: "https://github.com/JannatRahman" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/jannat-amila-rahman/" },
              { icon: Twitter, href: "#" },
            ].map((s, i) => (
              <motion.a
                key={i}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-xl glass grid place-items-center hover:bg-primary/15 hover:border-primary/35 transition-all duration-300"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <s.icon className="w-[18px] h-[18px]" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
          className="relative mx-auto lg:ml-auto"
        >
          <div className="absolute inset-0 bg-gradient-primary rounded-full blur-3xl opacity-30 animate-glow-pulse" />

          <div className="relative animate-float">
            <div className="absolute -inset-3 bg-gradient-primary rounded-3xl opacity-40 blur-2xl animate-gradient-shift" />
            <Image
              src={heroAvatar}
              alt="Amila Rahman — Web Developer"
              width={500}
              height={500}
              className="relative w-[300px] h-[300px] md:w-[420px] md:h-[420px] object-cover rounded-3xl border border-white/10 glass"
              priority
            />
          </div>

          {tags.map((tag, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: tag.delay, type: "spring", stiffness: 200, damping: 15 }}
              style={{ top: tag.top, left: tag.left, right: tag.right }}
              className="absolute glass px-4 py-2 rounded-xl text-xs font-semibold animate-float-delayed border border-white/5"
              // @ts-ignore
              animation-delay={`${tag.delay}s`}
            >
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {tag.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground text-xs flex flex-col items-center gap-2"
      >
        <span className="font-medium tracking-wider uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <div className="w-5 h-8 rounded-full border-2 border-primary/30 grid place-items-start pt-1.5">
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-1 h-1.5 rounded-full bg-primary"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
