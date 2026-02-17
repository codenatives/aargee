"use client";

import Link from "next/link";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { SERVICES } from "@/lib/constants";
import { getServiceIcon } from "@/components/icons/ServiceIcons";

export default function ServicesPreview() {
  return (
    <SectionWrapper>
      <SectionHeading
        label="What We Do"
        title="Enterprise AI Services"
        description="End-to-end AI consulting services designed to transform your operations and accelerate innovation."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.slice(0, 3).map((service, i) => {
          const Icon = getServiceIcon(service.icon);
          return (
            <GlassCard key={service.id} delay={i * 0.1}>
              <Icon className="w-12 h-12 mb-5" />
              <h3 className="text-xl font-bold text-deep-blue dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-deep-blue/60 dark:text-white/60 text-sm leading-relaxed mb-4">
                {service.shortDesc}
              </p>
              <Link
                href="/services"
                className="inline-flex items-center text-neon-cyan text-sm font-semibold hover:gap-2 transition-all"
              >
                Learn More
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid sm:grid-cols-2 gap-6 mt-6 max-w-3xl mx-auto">
        {SERVICES.slice(3).map((service, i) => {
          const Icon = getServiceIcon(service.icon);
          return (
            <GlassCard key={service.id} delay={(i + 3) * 0.1}>
              <Icon className="w-12 h-12 mb-5" />
              <h3 className="text-xl font-bold text-deep-blue dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-deep-blue/60 dark:text-white/60 text-sm leading-relaxed mb-4">
                {service.shortDesc}
              </p>
              <Link
                href="/services"
                className="inline-flex items-center text-neon-cyan text-sm font-semibold hover:gap-2 transition-all"
              >
                Learn More
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </GlassCard>
          );
        })}
      </div>

      <div className="text-center mt-12">
        <Link
          href="/services"
          className="inline-flex items-center px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105"
        >
          View All Services
          <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>
    </SectionWrapper>
  );
}
