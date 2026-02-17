"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import FloatingElements from "@/components/ui/FloatingElements";

const differentiators = [
  {
    title: "Domain Expertise",
    desc: "Deep understanding of industry-specific challenges across manufacturing, finance, healthcare, and retail.",
    icon: (
      <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Production-First Mindset",
    desc: "We build AI solutions meant for production from day one — not just proofs-of-concept that never scale.",
    icon: (
      <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Measurable ROI",
    desc: "Every engagement starts with clear KPIs and success metrics. We measure and optimize for real business impact.",
    icon: (
      <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    title: "End-to-End Partnership",
    desc: "From strategy to deployment to ongoing optimization — we stay with you through the entire AI journey.",
    icon: (
      <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

const timeline = [
  { year: "2019", title: "Founded", desc: "Aar Gee Info Solutions established with a vision to democratize enterprise AI." },
  { year: "2020", title: "First Enterprise Client", desc: "Delivered our first production AI system for a manufacturing enterprise." },
  { year: "2021", title: "Data Engineering Practice", desc: "Expanded services to include modern data platform design and migration." },
  { year: "2022", title: "50+ Clients", desc: "Crossed the 50-client milestone across 8 industries with a 98% retention rate." },
  { year: "2023", title: "AI Agents Division", desc: "Launched dedicated AI Agents & Automation practice to meet growing demand." },
  { year: "2024", title: "LLM Center of Excellence", desc: "Established LLM CoE for custom fine-tuning, RAG, and enterprise GenAI solutions." },
];

export default function AboutPageClient() {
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
            About Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-deep-blue dark:text-white mb-6"
          >
            Building the{" "}
            <span className="gradient-text">AI-Powered</span>{" "}
            Enterprise
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-deep-blue/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            We&apos;re on a mission to make enterprise AI practical, accessible,
            and impactful for organizations of every scale.
          </motion.p>
        </div>
      </section>

      {/* Vision & Mission */}
      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-8">
          <GlassCard delay={0}>
            <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-deep-blue dark:text-white mb-4">Our Vision</h3>
            <p className="text-deep-blue/70 dark:text-white/70 leading-relaxed">
              To be the most trusted AI transformation partner for enterprises worldwide,
              enabling every organization to harness the full potential of artificial
              intelligence to drive innovation, efficiency, and sustainable growth.
            </p>
          </GlassCard>

          <GlassCard delay={0.15}>
            <div className="w-12 h-12 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-6">
              <svg className="w-6 h-6 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-deep-blue dark:text-white mb-4">Our Mission</h3>
            <p className="text-deep-blue/70 dark:text-white/70 leading-relaxed">
              To deliver practical, production-grade AI solutions that create measurable
              business value. We bridge the gap between cutting-edge AI research and
              real-world enterprise applications through expert consulting, hands-on
              implementation, and long-term partnership.
            </p>
          </GlassCard>
        </div>
      </SectionWrapper>

      {/* Founder Section */}
      <SectionWrapper className="bg-deep-blue/[0.02] dark:bg-white/[0.02]">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-2xl p-8 md:p-12">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-cyan/5 flex items-center justify-center mb-6 mx-auto lg:mx-0">
                <span className="text-3xl font-bold text-neon-cyan">RG</span>
              </div>
              <div className="text-center lg:text-left">
                <h3 className="text-2xl font-bold text-deep-blue dark:text-white">Founder & CEO</h3>
                <p className="text-neon-cyan font-medium mb-4">Aar Gee Info Solutions</p>
                <div className="flex justify-center lg:justify-start gap-3 mt-4">
                  <div className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium">
                    AI/ML Expert
                  </div>
                  <div className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium">
                    15+ Years
                  </div>
                  <div className="px-3 py-1 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-medium">
                    Enterprise Tech
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-neon-cyan text-xs font-semibold uppercase tracking-widest">Leadership</span>
            <h2 className="text-3xl md:text-4xl font-bold text-deep-blue dark:text-white mt-2 mb-6">
              Founded on Deep Expertise
            </h2>
            <p className="text-deep-blue/70 dark:text-white/70 leading-relaxed mb-4">
              With over 15 years of experience in enterprise technology and AI, our founder
              brings a unique blend of technical depth and business acumen to every engagement.
            </p>
            <p className="text-deep-blue/70 dark:text-white/70 leading-relaxed mb-4">
              Having led AI transformations at Fortune 500 companies and built ML platforms
              at scale, the vision behind Aar Gee Info Solutions was born from a simple
              observation: most enterprises struggle not with AI technology, but with
              translating it into real business value.
            </p>
            <p className="text-deep-blue/70 dark:text-white/70 leading-relaxed">
              That&apos;s why we built a consulting practice that combines world-class
              technical capability with a relentless focus on measurable outcomes.
            </p>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Why Choose Us / Differentiators */}
      <SectionWrapper>
        <SectionHeading
          label="Why Choose Us"
          title="What Sets Us Apart"
          description="We don't just advise — we build, deploy, and optimize. Here's what makes our approach different."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {differentiators.map((d, i) => (
            <GlassCard key={d.title} delay={i * 0.1}>
              <div className="w-14 h-14 rounded-xl bg-neon-cyan/10 flex items-center justify-center mb-5">
                {d.icon}
              </div>
              <h3 className="text-xl font-bold text-deep-blue dark:text-white mb-3">
                {d.title}
              </h3>
              <p className="text-deep-blue/60 dark:text-white/60 text-sm leading-relaxed">
                {d.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </SectionWrapper>

      {/* Timeline */}
      <section className="relative py-24 bg-deep-blue dark:bg-deep-blue-dark overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Journey"
            title="Milestones That Define Us"
            description="A timeline of growth, innovation, and impact."
            light
          />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-neon-cyan/20" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 md:gap-0 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-neon-cyan mt-1.5 glow-cyan-sm" />

                  {/* Content */}
                  <div className={`pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <span className="text-neon-cyan font-bold text-lg">{item.year}</span>
                    <h3 className="text-xl font-bold text-white mt-1">{item.title}</h3>
                    <p className="text-white/60 text-sm mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
