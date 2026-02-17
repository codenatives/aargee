"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { CASE_STUDIES } from "@/lib/constants";

export default function CaseStudyHighlight() {
  const featured = CASE_STUDIES[0];

  return (
    <SectionWrapper>
      <SectionHeading
        label="Proven Results"
        title="Real Impact, Measurable Outcomes"
        description="See how we've helped enterprises unlock the power of AI with solutions that drive real business value."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card rounded-2xl overflow-hidden"
      >
        <div className="grid lg:grid-cols-2 gap-0">
          {/* Illustration side */}
          <div className="relative bg-gradient-to-br from-deep-blue to-deep-blue-dark p-8 md:p-12 flex items-center justify-center min-h-[300px]">
            <div className="grid-pattern absolute inset-0 opacity-30" />
            <svg
              viewBox="0 0 400 300"
              fill="none"
              className="relative z-10 w-full max-w-sm"
            >
              <rect x="60" y="100" width="120" height="120" rx="8" stroke="#00E5FF" strokeWidth="2" strokeOpacity="0.3" fill="#00E5FF" fillOpacity="0.05" />
              <rect x="220" y="80" width="120" height="140" rx="8" stroke="#00E5FF" strokeWidth="2" strokeOpacity="0.3" fill="#00E5FF" fillOpacity="0.05" />
              <circle cx="120" cy="160" r="30" stroke="#00E5FF" strokeWidth="2" fill="#00E5FF" fillOpacity="0.1" />
              <circle cx="280" cy="150" r="40" stroke="#00E5FF" strokeWidth="2" fill="#00E5FF" fillOpacity="0.1" />
              <path d="M150 160H220" stroke="#00E5FF" strokeWidth="2" strokeDasharray="6 4" />
              <path d="M120 130V80L280 80V110" stroke="#00E5FF" strokeWidth="1.5" strokeOpacity="0.5" strokeDasharray="4 4" />
              <path d="M80 260L160 200L240 230L340 120" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M310 120H340V150" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-neon-cyan/20 text-neon-cyan text-xs font-semibold">
              {featured.industry}
            </div>
          </div>

          {/* Content side */}
          <div className="p-8 md:p-12">
            <div className="flex flex-wrap gap-2 mb-4">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h3 className="text-2xl md:text-3xl font-bold text-deep-blue dark:text-white mb-4">
              {featured.title}
            </h3>

            <p className="text-deep-blue/60 dark:text-white/60 leading-relaxed mb-8">
              {featured.solution}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {featured.results.map((result) => (
                <div key={result.label} className="text-center p-4 rounded-xl bg-deep-blue/5 dark:bg-white/5">
                  <div className="text-2xl md:text-3xl font-bold text-neon-cyan mb-1">
                    {result.metric}
                  </div>
                  <div className="text-xs text-deep-blue/50 dark:text-white/50 font-medium">
                    {result.label}
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/case-studies"
              className="inline-flex items-center text-neon-cyan font-semibold hover:gap-2 transition-all"
            >
              View All Case Studies
              <svg className="w-5 h-5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
