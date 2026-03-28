"use client";

import { motion } from "framer-motion";
import { ArrowDown, Play, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import TypingText from "@/components/shared/TypingText";
import { PERSON } from "@/lib/data";

interface OrbProps {
  className: string;
  delay?: number;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
}

// Floating orb component
function Orb({ className, delay = 0, top, left, right, bottom }: OrbProps) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${className}`}
      style={{ top, left, right, bottom }}
      animate={{
        x: [0, 40, -20, 0],
        y: [0, -30, 40, 0],
        scale: [1, 1.15, 0.9, 1],
      }}
      transition={{ duration: 12, delay, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

// Animated particle grid
function ParticleGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 grid-overlay opacity-60" />
      {/* Glowing grid intersections */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-1 w-1 rounded-full bg-neon-blue"
          style={{
            left: `${10 + (i % 4) * 25}%`,
            top:  `${15 + Math.floor(i / 4) * 50}%`,
          }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5, 0.5] }}
          transition={{
            duration: 3,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const scrollTo = (id: string) =>
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item = {
    hidden: { opacity: 0, y: 30 },
    show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-dark px-6 pt-20"
    >
      {/* Background */}
      <ParticleGrid />
      <Orb className="h-[500px] w-[500px] bg-neon-blue"   top="-10%"  left="-10%"  delay={0} />
      <Orb className="h-[400px] w-[400px] bg-neon-purple" bottom="5%" right="-5%" delay={4} />
      <Orb className="h-[300px] w-[300px] bg-neon-cyan"   top="60%"   left="40%"  delay={8} />

      {/* Scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent pointer-events-none"
        animate={{ y: ["-100vh", "100vh"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto max-w-5xl text-center"
      >
        {/* Badge */}
        <motion.div variants={item} className="mb-6 inline-flex">
          <span className="rounded-full neon-border px-5 py-2 text-xs font-semibold uppercase tracking-widest text-neon-blue">
            ✦ Welcome to my Portfolio ✦
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl font-extrabold leading-tight tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="block text-text-secondary font-medium text-3xl sm:text-4xl mb-3">
            Hi, I&apos;m
          </span>
          <span className="text-gradient">{PERSON.name}</span>
        </motion.h1>

        {/* Typing roles */}
        <motion.p
          variants={item}
          className="mt-6 text-xl sm:text-2xl text-text-secondary font-light"
        >
          I&apos;m a&nbsp;
          <TypingText />
        </motion.p>

        {/* Tagline */}
        <motion.p
          variants={item}
          className="mt-4 text-base text-text-muted max-w-lg mx-auto"
        >
          {PERSON.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("#portfolio")}
            className="gap-2 shadow-lg shadow-neon-blue/20 hover:shadow-neon-blue/40"
          >
            <Play className="h-4 w-4" />
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("#contact")}
            className="gap-2"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </Button>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          variants={item}
          className="mt-14 flex flex-wrap justify-center gap-x-10 gap-y-3 text-sm text-text-muted"
        >
          {["50+ Projects", "3+ Years", "20+ Clients", "5+ Platforms"].map((s) => (
            <span key={s} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-neon-blue" />
              {s}
            </span>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollTo("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 2 }, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs text-text-muted hover:text-neon-blue transition-colors"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
}
