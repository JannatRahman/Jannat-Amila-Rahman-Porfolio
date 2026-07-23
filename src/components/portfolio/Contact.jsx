"use client";
import { useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion } from "motion/react";
import { Mail, Github, Linkedin, MessageCircle, Send, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const contactInfo = [
  { icon: Mail, label: "Email", value: "jannatrahman1290@gmail.com", href: "mailto:jannatrahman1290@gmail.com" },
  { icon: MapPin, label: "Location", value: "Dhaka, Bangladesh", href: null },
  { icon: MessageCircle, label: "WhatsApp", value: "+880 1602-161433", href: "https://wa.me/8801602161433", external: true },
];

const socialLinks = [
  { icon: Github, href: "https://github.com/JannatRahman", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/jannat-amila-rahman/", label: "LinkedIn" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const item = {
  hidden: { opacity: 0, y: 25, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] } },
};

export function Contact() {
  const [state, handleSubmit] = useForm("meedlnlv");

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 right-0 section-divider" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="text-center mb-20"
        >
          <span className="text-primary font-semibold tracking-[0.2em] text-sm uppercase">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Let&apos;s build <span className="text-gradient-primary">something great</span>
          </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Have a project in mind or just want to say hi? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((c) => {
              const Wrapper = c.href ? "a" : "div";
              const wrapperProps = c.href
                ? {
                    href: c.href,
                    ...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
                  }
                : {};
              return (
                <motion.div key={c.label} variants={item}>
                  <Wrapper
                    {...wrapperProps}
                    className="glass rounded-2xl p-5 flex items-center gap-4 border border-white/5 hover-lift group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-primary grid place-items-center shrink-0 group-hover:glow transition-all duration-500">
                      <c.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">{c.label}</div>
                      <div className="font-medium text-sm">{c.value}</div>
                    </div>
                  </Wrapper>
                </motion.div>
              );
            })}

            <motion.div variants={item} className="glass rounded-2xl p-5 border border-white/5">
              <div className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Socials</div>
              <div className="flex gap-3">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-11 h-11 rounded-xl glass grid place-items-center hover:bg-primary/15 hover:border-primary/35 transition-all duration-300 border border-white/5"
                      whileHover={{ scale: 1.08, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-3 glass rounded-2xl p-8 space-y-5 border border-white/5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block font-medium">Full Name</label>
                <Input
                  name="name"
                  required
                  placeholder="Jane Doe"
                  className="bg-background/40 border-border rounded-xl input-focus-ring h-12"
                />
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block font-medium">Email</label>
                <Input
                  name="email"
                  required
                  type="email"
                  placeholder="jane@example.com"
                  className="bg-background/40 border-border rounded-xl input-focus-ring h-12"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block font-medium">Subject</label>
              <Input
                name="subject"
                required
                placeholder="Project inquiry"
                className="bg-background/40 border-border rounded-xl input-focus-ring h-12"
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block font-medium">Message</label>
              <Textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project..."
                className="bg-background/40 border-border rounded-xl input-focus-ring resize-none"
              />
            </div>
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
              <Button
                type="submit"
                disabled={state.submitting}
                size="lg"
                className="w-full bg-gradient-primary hover:opacity-90 glow-subtle hover:glow transition-all duration-500 rounded-xl h-13 text-base font-semibold group"
              >
                {state.succeeded ? (
                  <>
                    <CheckCircle2 className="mr-2 w-5 h-5" />
                    Message Sent Successfully!
                  </>
                ) : state.submitting ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="mr-2"
                    >
                      <Send className="w-5 h-5" />
                    </motion.div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    Send Message
                    <ArrowRight className="ml-1 w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </>
                )}
              </Button>
            </motion.div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
