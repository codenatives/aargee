"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-deep-blue via-deep-blue-light to-deep-blue-dark" />
      <div className="grid-pattern absolute inset-0 opacity-30" />

      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-neon-cyan/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-neon-cyan/15 text-neon-cyan text-xs font-semibold uppercase tracking-widest mb-6">
            Ready to Transform?
          </span>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Let&apos;s Build Your{" "}
            <span className="text-neon-cyan">AI Future</span>{" "}
            Together
          </h2>

          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-10">
            Schedule a free consultation with our AI experts and discover how we can help
            your enterprise unlock the full potential of artificial intelligence.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold text-base hover:shadow-xl hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105"
            >
              Book Free Consultation
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-white/20 text-white font-semibold text-base hover:border-neon-cyan/50 hover:text-neon-cyan transition-all duration-300"
            >
              See Our Results
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
