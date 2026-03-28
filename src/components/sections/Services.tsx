"use client";

import { motion } from "framer-motion";
import { Film, PenTool, Share2, Camera, ArrowRight, Check } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = { Film, PenTool, Share2, Camera };

const COLOR_CLASSES: Record<string, { text: string; bg: string; border: string; glow: string; gradient: string }> = {
  "neon-blue":   { text: "text-neon-blue",   bg: "bg-neon-blue/10",   border: "border-neon-blue/20",   glow: "hover:shadow-[0_0_40px_rgba(0,212,255,0.2)]",    gradient: "from-neon-blue to-neon-cyan"   },
  "neon-purple": { text: "text-neon-purple", bg: "bg-neon-purple/10", border: "border-neon-purple/20", glow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.2)]",   gradient: "from-neon-purple to-neon-pink" },
  "neon-cyan":   { text: "text-neon-cyan",   bg: "bg-neon-cyan/10",   border: "border-neon-cyan/20",   glow: "hover:shadow-[0_0_40px_rgba(34,211,238,0.2)]",   gradient: "from-neon-cyan to-neon-blue"   },
  "neon-pink":   { text: "text-neon-pink",   bg: "bg-neon-pink/10",   border: "border-neon-pink/20",   glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.2)]",   gradient: "from-neon-pink to-neon-purple" },
};

export default function Services() {
  return (
    <section id="services" className="relative section-padding bg-dark overflow-hidden">
      <div className="absolute top-0 left-1/4 h-80 w-80 rounded-full bg-neon-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 h-80 w-80 rounded-full bg-neon-purple/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="What I Do"
          title="Services"
          highlight="Offered"
          description="From concept to delivery — professional creative services tailored to your needs."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            const c = COLOR_CLASSES[service.color];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={cn(
                  "group glass rounded-2xl p-6 border flex flex-col gap-5 cursor-default",
                  "transition-all duration-400 hover:glass-strong",
                  c.border, c.glow
                )}
              >
                {/* Icon */}
                <div className={cn("inline-flex h-14 w-14 items-center justify-center rounded-xl", c.bg)}>
                  <Icon className={cn("h-7 w-7", c.text)} />
                </div>

                {/* Title + desc */}
                <div>
                  <h3 className={cn("text-lg font-bold mb-2", c.text)}>{service.title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">{service.description}</p>
                </div>

                {/* Features */}
                <ul className="flex-1 space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-text-muted">
                      <Check className={cn("h-3.5 w-3.5 mt-0.5 flex-shrink-0", c.text)} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={cn(
                    "flex items-center gap-2 text-sm font-semibold transition-all duration-200",
                    c.text, "hover:gap-3"
                  )}
                >
                  Learn More <ArrowRight className="h-4 w-4" />
                </button>

                {/* Bottom gradient accent */}
                <div
                  className={cn(
                    "absolute bottom-0 left-0 right-0 h-0.5 rounded-b-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    c.gradient
                  )}
                />
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-16 glass rounded-2xl border border-neon-blue/20 p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-text-primary mb-2">
            Ready to bring your vision to life?
          </h3>
          <p className="text-text-secondary mb-6">
            Let&apos;s collaborate and create something extraordinary together.
          </p>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple px-8 py-3 text-sm font-semibold text-dark shadow-lg hover:shadow-neon-blue/30 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            Get In Touch <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
