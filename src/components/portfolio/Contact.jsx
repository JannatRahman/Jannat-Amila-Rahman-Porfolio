"use client";

import { useState, useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  CheckCircle2,
  Send,
  Copy,
  Check,
  Clock,
  ArrowUpRight,
  AlertCircle,
  Loader2,
} from "lucide-react";

export function Contact() {
  const [state, handleSubmit] = useForm("meedlnlv");
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const [clientErrors, setClientErrors] = useState({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Calculate Dhaka Time (GMT+6)
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format to Dhaka timezone
      const timeString = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Dhaka",
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      }).format(now);
      setLocalTime(timeString);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("jannatrahman1290@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (clientErrors[name]) {
      setClientErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const onSubmit = (e) => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter your name.";
    if (!formData.email.trim()) {
      errors.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please provide a valid email address.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = "Please include a message of at least 10 characters.";
    }

    if (Object.keys(errors).length > 0) {
      e.preventDefault();
      setClientErrors(errors);
      return;
    }

    handleSubmit(e);
  };

  return (
    <section id="contact" className="py-28 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-primary mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              05 / Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
              Let&apos;s build something <span className="text-gradient-primary">exceptional.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted-foreground max-w-md font-normal leading-relaxed">
            Whether you have an upcoming project, are looking for a full-stack engineer, or want to connect—my inbox is open.
          </p>
        </motion.div>

        {/* Contact Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info & Editorial Contact Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-7 sm:p-8 rounded-3xl glass-card border border-border space-y-6 shadow-card">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-2 tracking-tight">
                  Start a Conversation
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  I am available for full-time full-stack engineering roles, contracts, and thoughtful product collaborations.
                </p>
              </div>

              {/* Verified Email Box with 1-Click Copy */}
              <div className="p-4 rounded-2xl glass border border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-[10px] font-mono uppercase text-muted-foreground tracking-wider">
                      Direct Email
                    </div>
                    <a
                      href="mailto:jannatrahman1290@gmail.com"
                      className="text-xs sm:text-sm font-semibold text-foreground hover:text-primary transition-colors truncate block"
                    >
                      jannatrahman1290@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg glass border border-border hover:border-primary/40 text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-1.5 shrink-0 transition-all"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location & Timezone Details */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl glass border border-border">
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>Location</span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-foreground">
                    Dhaka, Bangladesh
                  </div>
                  <div className="text-[11px] text-muted-foreground">Open to Remote</div>
                </div>

                <div className="p-4 rounded-2xl glass border border-border">
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground mb-1">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>Local Time</span>
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-foreground">
                    {localTime || "GMT+6"}
                  </div>
                  <div className="text-[11px] text-emerald-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Timezone
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-4 border-t border-border/80">
                <div className="text-xs font-mono uppercase text-muted-foreground tracking-wider mb-3">
                  Verified Profiles
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://github.com/JannatRahman"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass border border-border hover:border-primary/40 text-xs font-medium text-foreground transition-all"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/jannat-amila-rahman/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass border border-border hover:border-primary/40 text-xs font-medium text-foreground transition-all"
                  >
                    <Linkedin className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Working Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="p-7 sm:p-10 rounded-3xl glass-card border border-border shadow-elevation relative">
              <AnimatePresence mode="wait">
                {state.succeeded ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-12 flex flex-col items-center text-center space-y-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-md">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h4 className="text-2xl font-bold text-foreground">Message Sent Successfully</h4>
                    <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
                      Thank you for reaching out! Your message has been delivered directly to my inbox. I will review it and get back to you shortly.
                    </p>
                    <button
                      onClick={() => {
                        window.location.reload();
                      }}
                      className="mt-4 px-5 py-2.5 rounded-xl text-xs font-semibold glass border border-border hover:border-primary/40 text-foreground transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={onSubmit} className="space-y-5">
                    <div>
                      <h4 className="text-lg font-bold text-foreground mb-1 tracking-tight">
                        Send a Direct Message
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        Fill out the details below and I&apos;ll respond promptly.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Name Field */}
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-mono uppercase text-muted-foreground mb-1.5"
                        >
                          Your Name <span className="text-primary">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Alex Morgan"
                          disabled={state.submitting}
                          className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary/60 focus:outline-none text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                        />
                        {clientErrors.name && (
                          <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                            <AlertCircle className="w-3 h-3" />
                            {clientErrors.name}
                          </p>
                        )}
                        <ValidationError prefix="Name" field="name" errors={state.errors} />
                      </div>

                      {/* Email Field */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-mono uppercase text-muted-foreground mb-1.5"
                        >
                          Email Address <span className="text-primary">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          disabled={state.submitting}
                          className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary/60 focus:outline-none text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                        />
                        {clientErrors.email && (
                          <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                            <AlertCircle className="w-3 h-3" />
                            {clientErrors.email}
                          </p>
                        )}
                        <ValidationError prefix="Email" field="email" errors={state.errors} />
                      </div>
                    </div>

                    {/* Subject Field */}
                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-mono uppercase text-muted-foreground mb-1.5"
                      >
                        Subject / Project Topic
                      </label>
                      <input
                        id="subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Full-Stack Opportunity / Project Consultation"
                        disabled={state.submitting}
                        className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary/60 focus:outline-none text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
                      />
                    </div>

                    {/* Message Field */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-mono uppercase text-muted-foreground mb-1.5"
                      >
                        Message <span className="text-primary">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, timeline, or requirements..."
                        disabled={state.submitting}
                        className="w-full px-4 py-3 rounded-xl glass border border-border focus:border-primary/60 focus:outline-none text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors resize-y min-h-[120px]"
                      />
                      {clientErrors.message && (
                        <p className="text-[11px] text-rose-400 mt-1 flex items-center gap-1 font-mono">
                          <AlertCircle className="w-3 h-3" />
                          {clientErrors.message}
                        </p>
                      )}
                      <ValidationError prefix="Message" field="message" errors={state.errors} />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={state.submitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer group"
                    >
                      {state.submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
