"use client";

import { usePathname } from "next/navigation";
import { useReducedMotion } from "motion/react";
import { ArrowUp, Github, Linkedin, Mail, FileText, MapPin, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Tech Stack", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReducedMotion = useReducedMotion();

  const linkHref = (href) => (isHome ? href : `/${href}`);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handleAnchorClick = (e, href) => {
    if (!isHome || !href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <footer className="relative border-t border-border/80 pt-16 pb-12 overflow-hidden bg-background">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border/60">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl glass border border-white/10 flex items-center justify-center shadow-sm">
                <span className="font-mono text-xs font-bold text-primary">AR</span>
              </div>
              <div>
                <span className="font-display font-bold text-base tracking-tight text-foreground block">
                  Amila Rahman
                </span>
                <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest block">
                  Full-Stack Web Developer
                </span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
              Building resilient digital products, scalable web architectures, and thoughtful frontend interfaces with Next.js, TypeScript, and MongoDB.
            </p>

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-mono">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>Dhaka, Bangladesh • Open to Worldwide Remote</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
              Navigation
            </div>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              {navItems.map((item) => (
                <li key={item.label}>
                  <a
                    href={linkHref(item.href)}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="text-muted-foreground hover:text-foreground transition-colors inline-block py-1"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Profiles & Resume */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-2">
              Connect &amp; Assets
            </div>
            <div className="flex flex-col gap-2.5 text-xs">
              <a
                href="https://github.com/JannatRahman"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Profile</span>
              </a>

              <a
                href="https://www.linkedin.com/in/jannat-amila-rahman/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href="mailto:jannatrahman1290@gmail.com"
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>jannatrahman1290@gmail.com</span>
              </a>

              <a
                href="https://drive.google.com/file/d/1BIBrueRrh_ogsDdNRSqnLDhFIBdL361w/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-mono text-[11px] flex items-center gap-1.5 pt-1 font-semibold group"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View Resume</span>
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright and Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-mono">
          <div>
            &copy; {new Date().getFullYear()} Amila Rahman. Designed &amp; built with craft.
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Next.js • TypeScript • Tailwind</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg glass border border-border hover:border-primary/50 text-foreground transition-all cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
