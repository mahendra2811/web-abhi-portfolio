"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { PORTFOLIO_ITEMS } from "@/lib/data";

const FILTERS = ["All", "Photography", "Video Editing", "Social Media"];

const ASPECT_MAP: Record<string, string> = {
  tall:   "aspect-[3/4]",
  wide:   "aspect-[4/3]",
  square: "aspect-square",
};

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) => p.category === filter);

  const prev = () =>
    setLightbox((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const next = () =>
    setLightbox((i) => (i === null ? null : (i + 1) % filtered.length));

  const currentItem = lightbox !== null ? filtered[lightbox] : null;

  return (
    <section id="portfolio" className="relative section-padding bg-surface overflow-hidden">
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-neon-cyan/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="My Work"
          title="Creative"
          highlight="Portfolio"
          description="A curated collection of projects spanning video, photography, and digital content creation."
        />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 flex flex-wrap justify-center gap-2"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? "bg-gradient-to-r from-neon-blue to-neon-purple text-dark shadow-lg shadow-neon-blue/20"
                  : "glass border border-white/10 text-text-secondary hover:text-text-primary hover:border-neon-blue/30"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Masonry grid */}
        <motion.div layout className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence>
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className={`group relative overflow-hidden rounded-xl break-inside-avoid cursor-pointer ${ASPECT_MAP[item.aspect]}`}
                onClick={() => setLightbox(i)}
                whileHover={{ scale: 1.02 }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-neon-blue mb-1">
                    {item.category}
                  </p>
                  <p className="text-sm font-bold text-text-primary">{item.title}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-text-secondary">
                    <ZoomIn className="h-3.5 w-3.5" />
                    <span>Click to view</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
            onClick={() => setLightbox(null)}
          >
            {/* Close */}
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 z-10 glass rounded-full p-2.5 text-text-secondary hover:text-text-primary transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Nav */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 z-10 glass rounded-full p-3 text-text-secondary hover:text-text-primary transition-colors"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 z-10 glass rounded-full p-3 text-text-secondary hover:text-text-primary transition-colors"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Image */}
            <motion.div
              key={currentItem.id}
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-h-[85vh] max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl neon-border">
                <Image
                  src={currentItem.src}
                  alt={currentItem.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 896px"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-neon-blue">
                    {currentItem.category}
                  </p>
                  <p className="text-lg font-bold text-text-primary">{currentItem.title}</p>
                </div>
                <ExternalLink className="h-4 w-4 text-text-muted" />
              </div>
              <p className="mt-2 text-center text-xs text-text-muted">
                {lightbox! + 1} / {filtered.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
