'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { STATS_DATA } from '../data/agencyData';
import { ShieldCheck, Award, Heart, Sparkles, Navigation } from 'lucide-react';

export default function WhyUs() {
  return (
    <section id="why-us-section" className="py-24 md:py-32 px-6 md:px-12 xl:px-24 bg-[#1B263B]/10 border-t border-[#778DA9]/10 relative overflow-hidden">
      
      {/* Decorative vector background graphics */}
      <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#415A77]/5 blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-20 right-0 w-[400px] h-[400px] bg-[#778DA9]/5 blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay with low opacity */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(119,141,169,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(119,141,169,0.01)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Main Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Block: Qualitative Philosophy & Floating Badges */}
          <div className="lg:col-span-5">
            <span className="font-mono text-[10px] tracking-widest text-[#778DA9] uppercase block mb-4">// TIMING & STANDARDS</span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-[#E0E1DD] leading-tight mb-8">
              Why Leaders Choose <span className="italic font-semibold text-[#778DA9]">Sankofa Labs</span>
            </h2>
            
            <p className="font-sans text-[#778DA9] text-sm md:text-base leading-relaxed mb-8 select-text">
              We look back to master foundational logic before assembling the systems of tomorrow. Our Accra-based studio is designed to supply transparent execution, bulletproof security, and world-class product design for founders who demand precision.
            </p>

            {/* Micro-Panel List: Floating badges */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 border border-[#778DA9]/15 p-4 bg-[#1B263B]/20">
                <div className="w-10 h-10 flex items-center justify-center border border-dashed border-[#778DA9]/30 text-[#778DA9]">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#E0E1DD] leading-none mb-1">Strict Architectural Audits</h4>
                  <p className="font-sans text-[11px] text-[#778DA9]">We audit every database query, security route, and code module before standard deployment.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-[#778DA9]/15 p-4 bg-[#1B263B]/20">
                <div className="w-10 h-10 flex items-center justify-center border border-dashed border-[#778DA9]/30 text-[#778DA9]">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#E0E1DD] leading-none mb-1">Award-Winning Standard Design</h4>
                  <p className="font-sans text-[11px] text-[#778DA9]">Every layout, font pairing, and color schema balances modern editorial elegance with flawless usability.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border border-[#778DA9]/15 p-4 bg-[#1B263B]/20 animate-pulse">
                <div className="w-10 h-10 flex items-center justify-center border border-dashed border-[#778DA9]/30 text-[#778DA9]">
                  <Navigation className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#E0E1DD] leading-none mb-1">Accra Roots // Global Delivery</h4>
                  <p className="font-sans text-[11px] text-[#778DA9]">Proudly built under high-consequence local constraints, serving clients across Africa, America, and Europe.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Block: Statistics Panels Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 justify-stretch items-stretch">
            {STATS_DATA.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border border-[#778DA9]/20 p-8 flex flex-col justify-between bg-[#1B263B]/30 hover:border-[#778DA9]/50 transition-all duration-300 relative group overflow-hidden"
              >
                {/* Asymmetrical background metric highlight */}
                <span className="absolute bottom-[-20%] right-[-10%] font-serif text-9xl font-black text-[#778DA9]/5 select-none transition-transform duration-500 group-hover:scale-110">
                  {idx + 1}
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-8 select-none">
                    <span className="font-mono text-[9px] text-[#778DA9] tracking-wider uppercase">METRIC INDEX 0{idx + 1}</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#778DA9]/40 group-hover:text-[#778DA9]/90 transition-colors" />
                  </div>

                  {/* Oversized Number */}
                  <span className="font-serif text-5xl md:text-6xl font-black text-[#E0E1DD] block tracking-tight mb-4 select-text">
                    {stat.value}
                  </span>

                  <h3 className="font-serif text-lg font-bold text-[#E0E1DD] mb-2 select-text">
                    {stat.label}
                  </h3>

                  <p className="font-sans text-[#778DA9] text-xs md:text-sm leading-relaxed max-w-[240px] select-text">
                    {stat.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
