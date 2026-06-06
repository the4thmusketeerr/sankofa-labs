/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Hero from '@/src/components/Hero';
import Services from '@/src/components/Services';
import PortfolioShowcase from '@/src/components/PortfolioShowcase';
import WhyUs from '@/src/components/WhyUs';

export default function HomePage() {
  const router = useRouter();

  return (
    <motion.div
      key="page-home"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {/* Splitted hero section */}
      <Hero
        onViewWork={() => router.push('/portfolio')}
        onStartProject={() => router.push('/contact')}
      />

      {/* Advanced Services section */}
      <Services />

      {/* Large Horizontal Portfolio Showcase Preview */}
      <PortfolioShowcase
        mode="featured"
        onSelectProject={() => router.push('/portfolio')}
      />

      {/* Interactive Statistics and reasons */}
      <WhyUs />

      {/* Bold Final CTA */}
      <section
        id="homepage-creative-cta"
        className="py-24 md:py-36 px-6 md:px-12 xl:px-24 bg-[#0D1B2A] relative overflow-hidden border-t border-[#778DA9]/10"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#415A77]/10 blur-[130px] pointer-events-none" />

        <div className="mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1.5 border border-[#778DA9]/20 bg-[#1B263B]/50 text-[#778DA9] font-mono text-[10px] uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#778DA9]" />
            <span>Forge a technical partnership</span>
          </motion.div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-[#E0E1DD] tracking-tight leading-none mb-8 select-text">
            Let's Build Something <br className="hidden md:inline" />
            <span className="italic font-semibold text-[#778DA9] block md:inline mt-2 md:mt-0">
              Meaningful.
            </span>
          </h2>

          <p className="font-sans text-sm md:text-base text-[#778DA9] max-w-md mx-auto mb-10 leading-relaxed select-text">
            We bring top-tier custom software, mobile databases, and machine
            learning standards out of conceptual design and straight into
            production. Let's design yours.
          </p>

          <button
            onClick={() => router.push('/contact')}
            className="group relative px-10 py-5 bg-[#E0E1DD] text-[#0D1B2A] text-xs font-mono font-bold tracking-widest uppercase overflow-hidden select-none "
          >
            <span className="absolute inset-0 bg-[#778DA9] translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10 flex items-center justify-center gap-2 font-bold hover:text-white transition-colors duration-300">
              Start Your Project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </span>
          </button>
        </div>
      </section>
    </motion.div>
  );
}
