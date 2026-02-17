"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import GlassCard from "@/components/ui/GlassCard";
import FloatingElements from "@/components/ui/FloatingElements";
import { BLOG_POSTS } from "@/lib/constants";
import { getServiceIcon } from "@/components/icons/ServiceIcons";

export default function BlogPageClient() {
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
            Blog & Insights
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-deep-blue dark:text-white mb-6"
          >
            AI{" "}
            <span className="gradient-text">Insights</span>{" "}
            & Perspectives
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-deep-blue/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            Expert perspectives on enterprise AI, emerging technologies, and strategies
            for successful digital transformation.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <SectionWrapper>
        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl overflow-hidden mb-12"
        >
          <div className="grid lg:grid-cols-2 gap-0">
            <div className="relative bg-gradient-to-br from-deep-blue to-deep-blue-dark p-8 md:p-12 flex items-center justify-center min-h-[300px]">
              <div className="grid-pattern absolute inset-0 opacity-30" />
              {(() => {
                const Icon = getServiceIcon(BLOG_POSTS[0].image);
                return <Icon className="w-32 h-32 opacity-60" />;
              })()}
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-neon-cyan/20 text-neon-cyan text-xs font-semibold">
                Featured
              </div>
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium">
                  {BLOG_POSTS[0].category}
                </span>
                <span className="text-deep-blue/40 dark:text-white/40 text-xs">
                  {BLOG_POSTS[0].date}
                </span>
                <span className="text-deep-blue/40 dark:text-white/40 text-xs">
                  {BLOG_POSTS[0].readTime}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-deep-blue dark:text-white mb-4">
                {BLOG_POSTS[0].title}
              </h2>
              <p className="text-deep-blue/60 dark:text-white/60 leading-relaxed mb-6">
                {BLOG_POSTS[0].excerpt}
              </p>
              <Link
                href="#"
                className="inline-flex items-center text-neon-cyan font-semibold hover:gap-2 transition-all w-fit"
              >
                Read Article
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.slice(1).map((post, i) => {
            const Icon = getServiceIcon(post.image);
            return (
              <GlassCard key={post.id} delay={i * 0.1}>
                <div className="relative bg-gradient-to-br from-deep-blue/5 to-deep-blue/10 dark:from-white/5 dark:to-white/10 rounded-xl p-8 flex items-center justify-center mb-6 -mx-2 -mt-2">
                  <Icon className="w-16 h-16 opacity-60" />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="text-deep-blue/40 dark:text-white/40 text-xs">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-deep-blue dark:text-white mb-3 leading-snug">
                  {post.title}
                </h3>
                <p className="text-deep-blue/60 dark:text-white/60 text-sm leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-deep-blue/40 dark:text-white/40">
                    {post.date}
                  </span>
                  <Link
                    href="#"
                    className="inline-flex items-center text-neon-cyan text-sm font-semibold hover:gap-1 transition-all"
                  >
                    Read
                    <svg className="w-3.5 h-3.5 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 glass-card rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-deep-blue dark:text-white mb-3">
            Stay Ahead with AI Insights
          </h3>
          <p className="text-deep-blue/60 dark:text-white/60 max-w-lg mx-auto mb-8">
            Subscribe to our newsletter for weekly insights on enterprise AI, delivered
            straight to your inbox.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-deep-blue/10 dark:border-white/10 text-deep-blue dark:text-white placeholder:text-deep-blue/40 dark:placeholder:text-white/30 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan outline-none transition-colors"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </SectionWrapper>
    </>
  );
}
