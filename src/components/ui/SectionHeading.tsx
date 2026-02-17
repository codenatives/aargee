"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-14 md:mb-16", center && "text-center")}>
      {label && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className={cn(
            "inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-4",
            light
              ? "bg-neon-cyan/20 text-neon-cyan"
              : "bg-neon-cyan/10 text-neon-cyan dark:bg-neon-cyan/10 dark:text-neon-cyan"
          )}
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-bold leading-tight",
          light ? "text-white" : "text-deep-blue dark:text-white"
        )}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className={cn(
            "mt-4 text-lg max-w-2xl leading-relaxed",
            center && "mx-auto",
            light ? "text-white/70" : "text-deep-blue/60 dark:text-white/60"
          )}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
