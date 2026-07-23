"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import { Award, Briefcase, Coffee, Users } from "lucide-react";
import aboutImg from "../../assets/main-about.jpeg";

const stats = [
  { icon: Briefcase, value: 1, suffix: "+", label: "Years Experience" },
  { icon: Award, value: 20, suffix: "+", label: "Projects Completed" },
  { icon: Users, value: 40, suffix: "+", label: "Happy Clients" },
  { icon: Coffee, value: 999, suffix: "+", label: "Cups of Coffee" },
];

function AnimatedCounter({ value, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);
    let raf;

    const step = () => {
      start += increment;
      if (start >= end) {
        setCount(end);
        return;
      }
      setCount(Math.floor(start));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span>{count}{suffix}</span>
  );
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
};

export function About() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <span className="text-primary font-semibold tracking-[0.2em] text-sm uppercase">About Me</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Crafting <span className="text-gradient-primary">digital experiences</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            A passionate developer turning complex problems into elegant, user-friendly solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-primary rounded-3xl opacity-15 blur-3xl" />
            <div className="relative rounded-3xl overflow-hidden glass border border-white/5 group">
              <Image
                src={aboutImg}
                alt="About Amila Rahman"
                width={600}
                height={700}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 glass-strong rounded-2xl p-5 border border-white/5 glow-subtle"
            >
              <div className="text-3xl font-bold text-gradient-primary">1+</div>
              <div className="text-xs text-muted-foreground mt-1">Years Building</div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 leading-tight">
              A passionate developer who loves clean code &amp; beautiful design
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed mb-10">
              <p>
                I&apos;m a Web Developer with experience in building scalable web
                applications. I specialize in React, Next.js, JavaScript ES6, and Node.js — turning
                complex problems into simple, elegant solutions.
              </p>
              <p>
                I&apos;m driven by curiosity, design detail, and a relentless pursuit of better user
                experiences. When I&apos;m not coding, you&apos;ll find me exploring design systems, contributing
                to open-source, or sketching new product ideas.
              </p>
            </div>

            <motion.div
              ref={statsRef}
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((s) => (
                <motion.div
                  key={s.label}
                  variants={item}
                  className="glass rounded-2xl p-5 hover-lift border border-white/5 cursor-default"
                >
                  <s.icon className="w-6 h-6 text-primary mb-3" />
                  <div className="text-3xl font-bold text-gradient">
                    <AnimatedCounter value={s.value} suffix={s.suffix} inView={statsInView} />
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
