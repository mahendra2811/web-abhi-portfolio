"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";
import { PERSON } from "@/lib/data";

const QUOTES = [
  {
    text: "Every frame I capture, every video I edit, every post I create carries a piece of my passion and a touch of my personality. Creativity isn't just what I do — it's who I am.",
    sub: "On the creative process",
  },
  {
    text: "Technology is my canvas and creativity is my brush. I believe the best content makes people feel something — laugh, dream, aspire, or simply smile.",
    sub: "On content creation",
  },
  {
    text: "Gaming taught me strategy. Video editing taught me patience. Photography taught me perspective. Life taught me that happiness is worth spreading.",
    sub: "On personal growth",
  },
];

export default function Testimonial() {
  return (
    <section className="relative section-padding bg-surface overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-neon-purple/8 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-5xl">
        {/* Central tagline */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <Quote className="mx-auto mb-6 h-12 w-12 text-neon-purple/60" />
          <h2 className="text-4xl font-extrabold sm:text-5xl md:text-6xl text-gradient leading-tight">
            &ldquo;{PERSON.tagline}&rdquo;
          </h2>
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-neon-blue/50" />
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full neon-border">
                <Image
                  src="/images/photo-2.jpg"
                  alt={PERSON.name}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="text-left">
                <p className="text-sm font-semibold text-text-primary">{PERSON.name}</p>
                <p className="text-xs text-text-muted">Creative Professional</p>
              </div>
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-neon-purple/50" />
          </div>
        </motion.div>

        {/* Quote cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="glass rounded-2xl border border-white/5 p-6 hover:border-neon-purple/20 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]"
            >
              <Quote className="mb-4 h-6 w-6 text-neon-purple/50" />
              <p className="text-sm leading-relaxed text-text-secondary italic">&ldquo;{q.text}&rdquo;</p>
              <div className="mt-4 pt-4 border-t border-white/5">
                <p className="text-xs font-medium text-neon-blue">{q.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fun facts row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 flex flex-wrap justify-center gap-6 text-center"
        >
          {[
            { emoji: "🎬", label: "Videos Edited", value: "200+" },
            { emoji: "📸", label: "Photos Taken", value: "5000+" },
            { emoji: "🎮", label: "Hours Gamed", value: "1000+" },
            { emoji: "📱", label: "Posts Published", value: "500+" },
          ].map(({ emoji, label, value }) => (
            <div
              key={label}
              className="glass rounded-2xl border border-white/5 px-6 py-4 min-w-[140px] hover:border-neon-cyan/20 transition-all duration-300 hover:scale-105"
            >
              <div className="text-3xl mb-1">{emoji}</div>
              <div className="text-2xl font-extrabold text-gradient">{value}</div>
              <div className="text-xs text-text-muted mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
