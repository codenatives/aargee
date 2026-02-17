"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import FloatingElements from "@/components/ui/FloatingElements";
import { COMPANY } from "@/lib/constants";

export default function ContactPageClient() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
            Contact Us
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-deep-blue dark:text-white mb-6"
          >
            Let&apos;s Start Your{" "}
            <span className="gradient-text">AI Journey</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-deep-blue/60 dark:text-white/60 max-w-2xl mx-auto"
          >
            Ready to transform your operations with AI? Reach out and let&apos;s
            explore the possibilities together.
          </motion.p>
        </div>
      </section>

      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold text-deep-blue dark:text-white mb-2">
              Send Us a Message
            </h2>
            <p className="text-deep-blue/60 dark:text-white/60 mb-8">
              Fill out the form and our team will get back to you within 24 hours.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-card rounded-2xl p-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-neon-cyan/20 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-deep-blue dark:text-white mb-3">
                  Message Sent!
                </h3>
                <p className="text-deep-blue/60 dark:text-white/60">
                  Thank you for reaching out. We&apos;ll be in touch shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-deep-blue dark:text-white mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-deep-blue/10 dark:border-white/10 text-deep-blue dark:text-white placeholder:text-deep-blue/40 dark:placeholder:text-white/30 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan outline-none transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-deep-blue dark:text-white mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-deep-blue/10 dark:border-white/10 text-deep-blue dark:text-white placeholder:text-deep-blue/40 dark:placeholder:text-white/30 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan outline-none transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-deep-blue dark:text-white mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-deep-blue/10 dark:border-white/10 text-deep-blue dark:text-white placeholder:text-deep-blue/40 dark:placeholder:text-white/30 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan outline-none transition-colors"
                    placeholder="Acme Inc."
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-deep-blue dark:text-white mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-deep-blue/10 dark:border-white/10 text-deep-blue dark:text-white placeholder:text-deep-blue/40 dark:placeholder:text-white/30 focus:border-neon-cyan focus:ring-1 focus:ring-neon-cyan outline-none transition-colors resize-none"
                    placeholder="Tell us about your project and how we can help..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-cyan-dim text-deep-blue font-semibold text-base hover:shadow-lg hover:shadow-neon-cyan/25 transition-all duration-300 hover:scale-105"
                >
                  Send Message
                  <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right side info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Contact info cards */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-deep-blue dark:text-white mb-6">
                Get In Touch
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-deep-blue dark:text-white">Email</p>
                    <p className="text-sm text-deep-blue/60 dark:text-white/60">{COMPANY.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-deep-blue dark:text-white">Phone</p>
                    <p className="text-sm text-deep-blue/60 dark:text-white/60">{COMPANY.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-neon-cyan/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-neon-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-deep-blue dark:text-white">Location</p>
                    <p className="text-sm text-deep-blue/60 dark:text-white/60">{COMPANY.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Calendly Placeholder */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-deep-blue dark:text-white mb-4">
                Schedule a Call
              </h3>
              <p className="text-deep-blue/60 dark:text-white/60 text-sm mb-6">
                Prefer a live conversation? Book a 30-minute free consultation directly on our calendar.
              </p>
              <div className="rounded-xl bg-deep-blue/5 dark:bg-white/5 border border-dashed border-deep-blue/20 dark:border-white/20 p-8 text-center">
                <svg className="w-12 h-12 text-neon-cyan/40 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-deep-blue/40 dark:text-white/40 font-medium">
                  Calendly Widget Integration
                </p>
                <p className="text-xs text-deep-blue/30 dark:text-white/30 mt-1">
                  Connect your Calendly account to enable scheduling
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-deep-blue dark:text-white mb-4">
                Our Office
              </h3>
              <div className="rounded-xl bg-deep-blue/5 dark:bg-white/5 border border-deep-blue/10 dark:border-white/10 h-48 flex items-center justify-center overflow-hidden">
                <div className="text-center">
                  <svg className="w-12 h-12 text-neon-cyan/40 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="text-sm text-deep-blue/40 dark:text-white/40 font-medium">
                    Map Integration
                  </p>
                  <p className="text-xs text-deep-blue/30 dark:text-white/30 mt-1">
                    Google Maps embed will appear here
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </SectionWrapper>
    </>
  );
}
