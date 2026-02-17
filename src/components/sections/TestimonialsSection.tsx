"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

export default function TestimonialsSection() {
  return (
    <SectionWrapper className="bg-deep-blue/[0.02] dark:bg-white/[0.02]">
      <SectionHeading
        label="Client Voices"
        title="Trusted by Industry Leaders"
        description="Hear from the enterprises that have transformed their operations with our AI consulting services."
      />

      <div className="grid md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="glass-card rounded-2xl p-8 relative"
          >
            <svg
              className="w-10 h-10 text-neon-cyan/20 mb-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" />
            </svg>

            <p className="text-deep-blue/80 dark:text-white/80 leading-relaxed mb-6 text-sm md:text-base">
              &ldquo;{t.quote}&rdquo;
            </p>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-cyan/30 to-neon-cyan/10 flex items-center justify-center">
                <span className="text-neon-cyan font-bold text-sm">
                  {t.author.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div>
                <div className="font-semibold text-sm text-deep-blue dark:text-white">
                  {t.author}
                </div>
                <div className="text-xs text-deep-blue/50 dark:text-white/50">
                  {t.role}, {t.company}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
