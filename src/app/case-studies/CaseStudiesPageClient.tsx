"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import FloatingElements from "@/components/ui/FloatingElements";
import { CASE_STUDIES } from "@/lib/constants";

const caseIllustrations: Record<string, React.ReactNode> = {
  manufacturing: (
    <svg viewBox="0 0 300 200" fill="none" className="w-full h-full">
      <rect x="30" y="60" width="80" height="80" rx="6" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.05" />
      <rect x="140" y="40" width="80" height="100" rx="6" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.05" />
      <circle cx="70" cy="100" r="20" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.1" />
      <circle cx="180" cy="90" r="25" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.1" />
      <path d="M110 100H140" stroke="#00E5FF" strokeWidth="1.5" strokeDasharray="4 3" />
      <path d="M50 170L110 130L170 150L260 80" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M240 80H260V100" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  fintech: (
    <svg viewBox="0 0 300 200" fill="none" className="w-full h-full">
      <rect x="40" y="30" width="100" height="140" rx="8" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.05" />
      <path d="M55 60H125" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M55 80H110" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M55 100H120" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M55 120H100" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.5" />
      <path d="M150 100L180 70L210 90L250 50" stroke="#00E5FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="180" cy="70" r="4" fill="#00E5FF" />
      <circle cx="210" cy="90" r="4" fill="#00E5FF" />
      <circle cx="250" cy="50" r="4" fill="#00E5FF" />
      <rect x="160" y="120" width="100" height="50" rx="6" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.05" />
      <path d="M175 145H245" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M175 155H225" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.4" />
    </svg>
  ),
  healthcare: (
    <svg viewBox="0 0 300 200" fill="none" className="w-full h-full">
      <circle cx="150" cy="100" r="50" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.05" />
      <path d="M150 80V120M130 100H170" stroke="#00E5FF" strokeWidth="3" strokeLinecap="round" />
      <circle cx="60" cy="60" r="20" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.08" />
      <circle cx="240" cy="60" r="20" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.08" />
      <circle cx="60" cy="150" r="20" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.08" />
      <circle cx="240" cy="150" r="20" stroke="#00E5FF" strokeWidth="1.5" fill="#00E5FF" fillOpacity="0.08" />
      <path d="M80 60L100 80" stroke="#00E5FF" strokeWidth="1" strokeDasharray="4 3" />
      <path d="M220 60L200 80" stroke="#00E5FF" strokeWidth="1" strokeDasharray="4 3" />
      <path d="M80 150L100 130" stroke="#00E5FF" strokeWidth="1" strokeDasharray="4 3" />
      <path d="M220 150L200 130" stroke="#00E5FF" strokeWidth="1" strokeDasharray="4 3" />
    </svg>
  ),
};

export default function CaseStudiesPageClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden animated-gradient">
        <FloatingElements />
        <div className="grid-pattern absolute inset-0" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-6"
          >
            Case Studies
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-deep-blue dark:text-white mb-6"
          >
            Proven{" "}
            <span className="gradient-text">Results</span>{" "}
            That Speak
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-deep-blue/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            Real-world AI implementations delivering measurable impact
            across industries.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <SectionWrapper>
        <div className="space-y-20">
          {CASE_STUDIES.map((cs, i) => (
            <motion.div
              key={cs.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-5 gap-0">
                {/* Illustration */}
                <div className="lg:col-span-2 relative bg-gradient-to-br from-deep-blue to-deep-blue-dark p-8 md:p-12 flex items-center justify-center min-h-[280px]">
                  <div className="grid-pattern absolute inset-0 opacity-30" />
                  <div className="relative z-10 w-full max-w-xs">
                    {caseIllustrations[cs.image]}
                  </div>
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-neon-cyan/20 text-neon-cyan text-xs font-semibold">
                    {cs.industry}
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-3 p-8 md:p-12">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cs.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold text-deep-blue dark:text-white mb-6">
                    {cs.title}
                  </h2>

                  {/* Problem - Solution - Results */}
                  <div className="space-y-6 mb-8">
                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-red-400 mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-400" />
                        Challenge
                      </h4>
                      <p className="text-deep-blue/60 dark:text-white/60 text-sm leading-relaxed">
                        {cs.problem}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold uppercase tracking-wider text-neon-cyan mb-2 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-neon-cyan" />
                        Solution
                      </h4>
                      <p className="text-deep-blue/60 dark:text-white/60 text-sm leading-relaxed">
                        {cs.solution}
                      </p>
                    </div>
                  </div>

                  {/* Results metrics */}
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-green-400 mb-4 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-400" />
                      Results
                    </h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {cs.results.map((result) => (
                        <div
                          key={result.label}
                          className="text-center p-4 rounded-xl bg-deep-blue/5 dark:bg-white/5"
                        >
                          <div className="text-xl md:text-2xl font-bold text-neon-cyan mb-1">
                            {result.metric}
                          </div>
                          <div className="text-xs text-deep-blue/50 dark:text-white/50 font-medium leading-tight">
                            {result.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* CTA */}
      <section className="relative py-24 bg-deep-blue dark:bg-deep-blue-dark overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl -translate-y-1/2" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Want Similar Results?
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Let&apos;s discuss how we can transform your operations with AI.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105"
            >
              Start a Conversation
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
