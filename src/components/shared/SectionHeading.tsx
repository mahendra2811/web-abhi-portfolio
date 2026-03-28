"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  highlight?: string;
  description?: string;
  center?: boolean;
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  highlight,
  description,
  center = true,
  className,
}: SectionHeadingProps) {
  const fullTitle = highlight ? `${title} ${highlight}` : title;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(center ? "text-center" : "text-left", "mb-16", className)}
    >
      {label && (
        <div className="mb-4 inline-flex items-center gap-2">
          <span className="h-px w-8 bg-neon-blue/50" />
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-neon-blue">
            {label}
          </span>
          <span className="h-px w-8 bg-neon-blue/50" />
        </div>
      )}

      <h2 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
        {title}{" "}
        {highlight && (
          <span className="text-gradient">{highlight}</span>
        )}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary md:text-lg mx-auto">
          {description}
        </p>
      )}

      {/* Decorative line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className={cn(
          "mt-6 h-px w-24 bg-gradient-to-r from-neon-blue to-neon-purple",
          center ? "mx-auto" : ""
        )}
      />
    </motion.div>
  );
}
