"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import FloatingElements from "@/components/ui/FloatingElements";
import { SERVICES } from "@/lib/constants";
import { getServiceIcon } from "@/components/icons/ServiceIcons";

export default function ServicesPageClient() {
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
            Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-deep-blue dark:text-white mb-6"
          >
            Enterprise AI{" "}
            <span className="gradient-text">Solutions</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-deep-blue/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            Comprehensive AI consulting services designed to transform every
            layer of your enterprise operations.
          </motion.p>
        </div>
      </section>

      {/* Services Detail */}
      <SectionWrapper>
        <div className="space-y-20">
          {SERVICES.map((service, i) => {
            const Icon = getServiceIcon(service.icon);
            const isEven = i % 2 === 0;

            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="scroll-mt-24"
              >
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className={isEven ? "" : "lg:order-2"}>
                    <div className="flex items-center gap-4 mb-6">
                      <Icon className="w-14 h-14" />
                      <div>
                        <span className="text-neon-cyan text-xs font-semibold uppercase tracking-widest">
                          Service 0{i + 1}
                        </span>
                        <h2 className="text-2xl md:text-3xl font-bold text-deep-blue dark:text-white">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-deep-blue/70 dark:text-white/70 leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <ul className="space-y-3 mb-8">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-3 text-sm text-deep-blue/70 dark:text-white/70"
                        >
                          <svg
                            className="w-5 h-5 text-neon-cyan shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold text-sm hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105"
                    >
                      Get Started
                      <svg
                        className="w-4 h-4 ml-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </Link>
                  </div>

                  <div className={isEven ? "" : "lg:order-1"}>
                    <GlassCard hover={false} className="p-8 md:p-10">
                      <div className="relative aspect-[4/3] flex items-center justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 to-transparent rounded-xl" />
                        <Icon className="w-32 h-32 opacity-80" />
                      </div>
                    </GlassCard>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Process Section */}
      <section className="relative py-24 bg-deep-blue dark:bg-deep-blue-dark overflow-hidden">
        <div className="grid-pattern absolute inset-0 opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Process"
            title="How We Deliver Results"
            description="A proven methodology that ensures successful AI implementation from day one."
            light
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Discovery",
                desc: "Deep dive into your business, data landscape, and AI readiness to identify high-impact opportunities.",
              },
              {
                step: "02",
                title: "Strategy",
                desc: "Develop a comprehensive AI roadmap with prioritized use cases, technology choices, and success metrics.",
              },
              {
                step: "03",
                title: "Build",
                desc: "Agile development and deployment of AI solutions with continuous testing and stakeholder collaboration.",
              },
              {
                step: "04",
                title: "Scale",
                desc: "Production hardening, monitoring, and continuous optimization to ensure lasting business impact.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-cyan/30 transition-colors"
              >
                <span className="text-5xl font-bold text-neon-cyan/10 absolute top-4 right-4">
                  {item.step}
                </span>
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center mb-4">
                    <span className="text-neon-cyan font-bold text-sm">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <SectionWrapper className="text-center">
        <SectionHeading
          label="Get Started"
          title="Ready to Transform Your Operations?"
          description="Let's discuss how our AI services can drive measurable value for your enterprise."
        />
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105"
        >
          Schedule a Consultation
          <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </SectionWrapper>
    </>
  );
}
