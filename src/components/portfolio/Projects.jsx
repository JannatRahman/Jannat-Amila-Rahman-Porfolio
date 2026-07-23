"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "motion/react";
import { ExternalLink, Github } from "lucide-react";
import p1 from "@/assets/Picture1.png";
import p2 from "@/assets/SkillSphere.png";
import p4 from "@/assets/bookvibe.png";
import p5 from "@/assets/playStore.jpg";
import p6 from "@/assets/image-new.jpg";
import p7 from "@/assets/bloodbridge.png";
import p8 from "@/assets/drivemart.png";
import p9 from "@/assets/beautyvault.jpg";

const projects = [
  {
    img: p7,
    title: "BloodBridge",
    desc: "Full-stack blood donation platform connecting donors, volunteers, and recipients through a secure role-based system with Stripe payments.",
    tags: ["JavaScript", "Next.js", "Node.js", "MongoDB", "Express.js", "React.js", "Tailwind CSS"],
    category: "Fullstack",
    live: "https://blood-bridge-client-five.vercel.app/",
    github: "https://github.com/JannatRahman/blood-bridge-client",
  },
  {
    img: p8,
    title: "DriveMart",
    desc: "Full-stack car marketplace with advanced search, filtering, sorting, pagination, and personalized analytics dashboard.",
    tags: ["TypeScript", "Next.js", "Node.js", "MongoDB", "Express.js", "React.js", "Tailwind CSS"],
    category: "Fullstack",
    live: "https://typescript-car-marketplace-client.vercel.app/",
    github: "https://github.com/JannatRahman/typescript-car-marketplace-client",
  },
  {
    img: p9,
    title: "BeautyVault",
    desc: "Premium beauty e-commerce app with elegant UI, seamless animations, authentication, and AI-powered recommendations.",
    tags: ["JavaScript", "Next.js", "Node.js", "MongoDB", "Express.js", "React.js", "BetterAuth"],
    category: "Fullstack",
    live: "https://beautyvault-client.vercel.app/",
    github: "https://github.com/JannatRahman/beautyvault-client",
  },
  {
    img: p6,
    title: "StudyNook",
    desc: "Modern online library room booking platform that allows students to find and reserve study rooms based on their preferences.",
    tags: ["JavaScript", "Next.js", "Node.js", "MongoDB", "React.js", "Tailwind CSS"],
    category: "Fullstack",
    live: "https://study-nook-phi.vercel.app/",
    github: "https://github.com/JannatRahman/studynook-client-server",
  },
  {
    img: p1,
    title: "KinKeeper",
    desc: "A modern contact and interaction management application with a clean, intuitive interface.",
    tags: ["JavaScript", "Next.js", "React.js", "Tailwind CSS"],
    category: "Frontend",
    live: "https://kin-keeper-rosy.vercel.app/",
    github: "https://github.com/JannatRahman/KinKeeper",
  },
  {
    img: p2,
    title: "SkillSphere",
    desc: "Modern online learning platform to help users explore trending courses and discover top instructors.",
    tags: ["JavaScript", "Next.js", "React.js"],
    category: "Frontend",
    live: "https://skill-sphere-kappa.vercel.app/register",
    github: "https://github.com/JannatRahman/SkillSphere",
  },
];

const filters = ["All", "Frontend", "Fullstack"];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-150, 150], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-150, 150], [-8, 8]), { stiffness: 300, damping: 30 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.92, filter: "blur(4px)" }}
      transition={{ delay: index * 0.05, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group glass rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.img}
          alt={project.title}
          width={800}
          height={600}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-center gap-3 pb-6">
          <motion.a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-xl bg-gradient-primary grid place-items-center glow-subtle"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink className="w-4 h-4" />
          </motion.a>
          {project.github && (
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-xl glass grid place-items-center border border-white/10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-4 h-4" />
            </motion.a>
          )}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display font-bold text-lg mb-2">{project.title}</h3>
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-2">{project.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <span key={t} className="text-[11px] px-2.5 py-1 rounded-lg bg-primary/8 text-primary/90 border border-primary/15 font-medium">
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-14"
        >
          <span className="text-primary font-semibold tracking-[0.2em] text-sm uppercase">Recent Work</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Featured <span className="text-gradient-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            A selection of projects that showcase my skills and experience.
          </p>
        </motion.div>

        <div className="flex justify-center gap-2 mb-14 flex-wrap">
          {filters.map((f) => (
            <motion.button
              key={f}
              onClick={() => setFilter(f)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? "bg-gradient-primary text-primary-foreground glow-subtle"
                  : "glass hover:border-primary/30 hover:text-foreground text-muted-foreground border border-white/5"
              }`}
            >
              {f}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.title} project={p} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
