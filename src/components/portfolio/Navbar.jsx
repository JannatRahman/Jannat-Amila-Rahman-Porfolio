"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X, ArrowUpRight, Download, Terminal, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { href: "#home", label: "Overview" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const linkHref = (href) => (isHome ? href : `/${href}`);

  const onScroll = useCallback(() => {
    if (!isHome) return;
    setScrolled(window.scrollY > 20);
    const sections = ["home", "about", "skills", "projects", "journey", "contact"];
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom >= 140) {
          setActive(id);
          break;
        }
      }
    }
  }, [isHome]);

  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-primary z-[70] origin-left"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          scrolled ? "py-3 bg-background/80 backdrop-blur-xl border-b border-border shadow-sm" : "py-5 bg-transparent"
        }`}
      >
        <nav className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          {/* Monogram / Brand */}
          <motion.a
            href={linkHref("#home")}
            className="flex items-center gap-3 group focus:outline-none"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="w-9 h-9 rounded-xl glass border border-white/10 group-hover:border-primary/40 flex items-center justify-center transition-all duration-300 shadow-sm relative overflow-hidden">
              <span className="font-mono text-xs font-semibold text-primary tracking-tight">AR</span>
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-tight text-foreground group-hover:text-primary transition-colors">
                Amila Rahman
              </span>
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
                Full-Stack Dev
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-1 glass px-3 py-1.5 rounded-full border border-border shadow-sm">
            {links.map((l) => {
              const id = l.href.slice(1);
              const isActive = active === id;
              return (
                <li key={l.href}>
                  <a
                    href={linkHref(l.href)}
                    className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-200 block ${
                      isActive
                        ? "text-foreground font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-primary/15 border border-primary/30 rounded-full z-0"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Header Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />

            <motion.a
              href="https://drive.google.com/file/d/19laPeOXs-VI3IY1a3nak2O9QS0LpMP66/view"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-foreground text-background hover:opacity-90 transition-opacity shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </motion.a>
          </div>

          {/* Mobile Menu & Theme Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              onClick={() => setOpen(!open)}
              className="w-9 h-9 rounded-xl glass border border-border grid place-items-center text-foreground focus:outline-none"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-2xl md:hidden pt-24 px-6 pb-8 flex flex-col justify-between"
          >
            <div className="space-y-2">
              <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest px-3">
                Navigation
              </span>
              <ul className="space-y-1 mt-2">
                {links.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <a
                      href={linkHref(l.href)}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        active === l.href.slice(1)
                          ? "bg-primary/10 text-primary font-semibold"
                          : "text-foreground hover:bg-muted"
                      }`}
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight className="w-4 h-4 opacity-40" />
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-6 border-t border-border">
              <a
                href="https://drive.google.com/file/d/19laPeOXs-VI3IY1a3nak2O9QS0LpMP66/view"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-primary text-primary-foreground shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Verified CV</span>
              </a>

              <div className="flex items-center justify-between text-xs text-muted-foreground px-2">
                <span>Dhaka, Bangladesh</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for work
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
