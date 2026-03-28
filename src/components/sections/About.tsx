"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Mail, Sparkles, CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedCounter from "@/components/shared/AnimatedCounter";
import { Badge } from "@/components/ui/badge";
import { PERSON, STATS } from "@/lib/data";

const SKILL_TAGS = [
  "Adobe Premiere Pro", "After Effects", "DaVinci Resolve",
  "Photoshop", "Lightroom", "Social Media Strategy",
  "Content Creation", "Brand Identity", "YouTube SEO",
  "Gaming", "Tech Reviews", "Community Management",
];

const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport:  { once: true, margin: "-60px" },
  transition: { duration: 0.65, delay, ease: "easeOut" },
});

export default function About() {
  return (
    <section id="about" className="relative section-padding bg-surface overflow-hidden">
      {/* Decorative bg blob */}
      <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-neon-purple/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-neon-blue/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="About Me"
          title="Creativity Meets"
          highlight="Technology"
          description="A passionate creative professional from Mumbai blending artistry with technical skill."
        />

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Photo column */}
          <motion.div {...fadeUp(0)} className="relative flex justify-center lg:justify-start">
            {/* Outer glow ring */}
            <div className="absolute inset-0 m-auto h-[360px] w-[360px] rounded-full bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 blur-2xl animate-pulse-glow" />

            {/* Image frame */}
            <div className="relative z-10 h-[360px] w-[300px] overflow-hidden rounded-2xl neon-border">
              <Image
                src="/images/photo-1.jpg"
                alt={PERSON.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-4 left-4 right-4"
              >
                <div className="glass rounded-xl px-4 py-2.5 flex items-center gap-3">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon-green" />
                  </span>
                  <span className="text-xs font-medium text-text-primary">{PERSON.availability}</span>
                </div>
              </motion.div>
            </div>

            {/* Floating icon cards */}
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-8 -right-4 glass rounded-xl p-3 hidden lg:block"
            >
              <Sparkles className="h-5 w-5 text-neon-purple" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0], rotate: [0, -2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              className="absolute bottom-24 -left-6 glass rounded-xl p-3 hidden lg:block"
            >
              <CheckCircle2 className="h-5 w-5 text-neon-green" />
            </motion.div>
          </motion.div>

          {/* Content column */}
          <div className="space-y-8">
            <motion.div {...fadeUp(0.15)}>
              <p className="text-base leading-relaxed text-text-secondary md:text-lg">
                {PERSON.bio}
              </p>
            </motion.div>

            {/* Contact chips */}
            <motion.div {...fadeUp(0.25)} className="flex flex-wrap gap-3">
              <span className="flex items-center gap-2 text-sm text-text-muted">
                <MapPin className="h-4 w-4 text-neon-blue" />
                {PERSON.location}
              </span>
              <span className="flex items-center gap-2 text-sm text-text-muted">
                <Mail className="h-4 w-4 text-neon-purple" />
                {PERSON.email}
              </span>
            </motion.div>

            {/* Stats */}
            <motion.div {...fadeUp(0.3)} className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {STATS.map(({ value, suffix, label }) => (
                <div
                  key={label}
                  className="glass rounded-xl p-4 text-center hover:neon-border transition-all duration-300 hover:scale-105"
                >
                  <div className="text-3xl font-extrabold text-gradient">
                    <AnimatedCounter value={value} suffix={suffix} />
                  </div>
                  <div className="mt-1 text-xs text-text-muted">{label}</div>
                </div>
              ))}
            </motion.div>

            {/* Skill tags */}
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-2">
              {SKILL_TAGS.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.04 }}
                >
                  <Badge
                    variant={
                      i % 5 === 0 ? "default"
                      : i % 5 === 1 ? "purple"
                      : i % 5 === 2 ? "cyan"
                      : i % 5 === 3 ? "pink"
                      : "green"
                    }
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
