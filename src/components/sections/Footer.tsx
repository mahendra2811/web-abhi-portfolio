"use client";

import { motion } from "framer-motion";
import { Zap, Heart, Instagram, Youtube, Twitter, Linkedin, ArrowUp } from "lucide-react";
import { PERSON, NAV_LINKS, SOCIALS } from "@/lib/data";

const SOCIAL_ICONS: Record<string, React.ElementType> = {
  Instagram, Youtube, Twitter, Linkedin,
};

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-surface border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-20 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple shadow-lg">
                <Zap className="h-5 w-5 text-dark" />
              </div>
              <div>
                <p className="font-bold text-text-primary">{PERSON.name}</p>
                <p className="text-xs text-text-muted">Creative Professional</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-text-secondary max-w-xs">
              {PERSON.tagline}. Based in {PERSON.location}.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-muted">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-sm text-text-secondary hover:text-neon-blue transition-colors duration-200"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-text-muted">
              Connect
            </p>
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
            <p className="mt-4 text-xs text-text-muted">{PERSON.email}</p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8">
          <p className="text-xs text-text-muted flex items-center gap-1.5">
            © {new Date().getFullYear()} {PERSON.name}. Made with
            <Heart className="h-3 w-3 text-neon-pink fill-neon-pink" />
            and creativity.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex h-9 w-9 items-center justify-center rounded-full glass border border-white/10 text-text-secondary hover:text-neon-blue hover:border-neon-blue/30 transition-all duration-200"
            aria-label="Back to top"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
