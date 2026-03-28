"use client";

import { motion } from "framer-motion";
import { Film, Camera, TrendingUp, Cpu, Gamepad2 } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import { SKILL_CATEGORIES } from "@/lib/data";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ElementType> = {
  Film, Camera, TrendingUp, Cpu, Gamepad2,
};

const COLOR_MAP: Record<string, string> = {
  "neon-blue":   { border: "border-neon-blue/20",   glow: "shadow-[0_0_30px_rgba(0,212,255,0.15)]",   text: "text-neon-blue",   bar: "from-neon-blue to-neon-cyan",    bg: "bg-neon-blue/10"   } as unknown as string,
  "neon-purple": { border: "border-neon-purple/20", glow: "shadow-[0_0_30px_rgba(168,85,247,0.15)]",  text: "text-neon-purple", bar: "from-neon-purple to-neon-pink",  bg: "bg-neon-purple/10" } as unknown as string,
  "neon-cyan":   { border: "border-neon-cyan/20",   glow: "shadow-[0_0_30px_rgba(34,211,238,0.15)]",  text: "text-neon-cyan",   bar: "from-neon-cyan to-neon-blue",    bg: "bg-neon-cyan/10"   } as unknown as string,
  "neon-pink":   { border: "border-neon-pink/20",   glow: "shadow-[0_0_30px_rgba(236,72,153,0.15)]",  text: "text-neon-pink",   bar: "from-neon-pink to-neon-purple",  bg: "bg-neon-pink/10"   } as unknown as string,
  "neon-green":  { border: "border-neon-green/20",  glow: "shadow-[0_0_30px_rgba(0,255,135,0.15)]",   text: "text-neon-green",  bar: "from-neon-green to-neon-cyan",   bg: "bg-neon-green/10"  } as unknown as string,
};

function getColor(key: string) {
  return COLOR_MAP[key] as unknown as Record<string, string>;
}

interface SkillCardProps {
  category: typeof SKILL_CATEGORIES[0];
  index: number;
}

function SkillCard({ category, index }: SkillCardProps) {
  const Icon = ICON_MAP[category.icon];
  const c = getColor(category.color);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02 }}
      className={cn(
        "group glass rounded-2xl p-6 border transition-all duration-400 hover:glass-strong cursor-default",
        c.border,
        "hover:" + c.glow
      )}
    >
      {/* Icon */}
      <div className={cn("mb-5 inline-flex h-14 w-14 items-center justify-center rounded-xl", c.bg)}>
        <Icon className={cn("h-7 w-7", c.text)} />
      </div>

      {/* Title */}
      <h3 className={cn("text-lg font-bold mb-1", c.text)}>{category.title}</h3>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="mb-1.5 flex justify-between text-xs text-text-muted">
          <span>Proficiency</span>
          <span>{category.level}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/5">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${category.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: "easeOut" }}
            className={cn("h-full rounded-full bg-gradient-to-r", c.bar)}
          />
        </div>
      </div>

      {/* Skill chips */}
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span
            key={skill}
            className={cn(
              "rounded-full px-2.5 py-0.5 text-xs font-medium border",
              c.bg, c.border, c.text
            )}
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative section-padding bg-dark overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-neon-purple/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Expertise"
          title="Skills &"
          highlight="Capabilities"
          description="A creative arsenal built through years of hands-on experience across multiple disciplines."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SKILL_CATEGORIES.map((cat, i) => (
            <SkillCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
