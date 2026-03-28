"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle, AlertCircle, Instagram, Youtube, Twitter, Linkedin } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { PERSON, SOCIALS } from "@/lib/data";

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Instagram, Youtube, Twitter, Linkedin,
};

type Status = "idle" | "loading" | "success" | "error";

function validate(name: string, email: string, message: string): string | null {
  if (!name.trim())    return "Name is required.";
  if (!email.trim())   return "Email is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email.";
  if (!message.trim()) return "Message is required.";
  if (message.length < 10)  return "Message must be at least 10 characters.";
  return null;
}

export default function Contact() {
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus]   = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const err = validate(name, email, message);
    if (err) { setErrorMsg(err); return; }
    setErrorMsg("");
    setStatus("loading");

    // Simulate API call (replace with real endpoint)
    await new Promise((res) => setTimeout(res, 1500));
    setStatus("success");
    setName(""); setEmail(""); setMessage("");
    setTimeout(() => setStatus("idle"), 5000);
  };

  const fadeUp = (delay = 0) => ({
    initial:     { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport:    { once: true, margin: "-60px" },
    transition:  { duration: 0.6, delay, ease: "easeOut" },
  });

  return (
    <section id="contact" className="relative section-padding bg-dark overflow-hidden">
      <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-neon-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-neon-purple/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="Let's Talk"
          title="Get In"
          highlight="Touch"
          description="Have a project in mind? Let's create something amazing together."
        />

        <div className="grid gap-12 lg:grid-cols-5 lg:items-start">
          {/* Info column */}
          <motion.div {...fadeUp(0)} className="lg:col-span-2 space-y-8">
            <div className="space-y-5">
              {[
                { icon: Mail, label: "Email", value: PERSON.email, color: "text-neon-blue" },
                { icon: MapPin, label: "Location", value: PERSON.location, color: "text-neon-purple" },
              ].map(({ icon: Icon, label, value, color }) => (
                <div key={label} className="flex items-start gap-4 glass rounded-xl p-4 border border-white/5 hover:border-neon-blue/20 transition-all duration-300">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-white/5">
                    <Icon className={`h-5 w-5 ${color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-text-muted">{label}</p>
                    <p className="text-sm text-text-primary">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div>
              <p className="mb-4 text-sm font-semibold text-text-secondary">Find me on</p>
              <div className="flex gap-3">
                {SOCIALS.map(({ label, icon, href }) => {
                  const Icon = SOCIAL_ICONS[icon];
                  return (
                    <motion.a
                      key={label}
                      href={href}
                      aria-label={label}
                      whileHover={{ scale: 1.15, y: -3 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex h-10 w-10 items-center justify-center rounded-lg glass border border-white/10 text-text-secondary hover:text-neon-blue hover:border-neon-blue/30 hover:shadow-[0_0_15px_rgba(0,212,255,0.2)] transition-all duration-200"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Availability badge */}
            <div className="glass rounded-xl border border-neon-green/20 p-4">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon-green" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-neon-green">{PERSON.availability}</p>
                  <p className="text-xs text-text-muted">Typically replies within 24 hours</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div {...fadeUp(0.2)} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl border border-white/5 p-8 space-y-5"
            >
              <h3 className="text-xl font-bold text-text-primary">Send a Message</h3>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Full Name *
                  </label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Abhijeet Moond"
                    disabled={status === "loading" || status === "success"}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                    Email Address *
                  </label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@example.com"
                    disabled={status === "loading" || status === "success"}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                  Message *
                </label>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or idea..."
                  rows={5}
                  disabled={status === "loading" || status === "success"}
                />
              </div>

              {/* Error */}
              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                >
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {errorMsg}
                </motion.div>
              )}

              {/* Success */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-lg border border-neon-green/30 bg-neon-green/10 px-4 py-3 text-sm text-neon-green"
                >
                  <CheckCircle className="h-4 w-4 flex-shrink-0" />
                  Message sent! I&apos;ll get back to you within 24 hours. ✨
                </motion.div>
              )}

              <Button
                type="submit"
                size="lg"
                className="w-full gap-2"
                disabled={status === "loading" || status === "success"}
              >
                {status === "loading" ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-dark border-t-transparent" />
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle className="h-4 w-4" />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
