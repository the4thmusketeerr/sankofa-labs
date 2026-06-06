'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TIMELINE_DATA, VALUES_DATA } from '../data/agencyData';
import { Calendar, Award, Scale, HelpCircle, Star, ArrowUpRight, CheckCircle2, MapPin } from 'lucide-react';

export default function AboutSection() {
  const [activeValueId, setActiveValueId] = useState<string>('innovation');

  return (
    <section id="about-story-section" className="py-24 md:py-32 bg-[#0D1B2A] relative overflow-hidden text-[#E0E1DD]">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[#1B263B]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-[#415A77]/5 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-12 xl:px-24">
        
        {/* ================= HERO INTRO SECTION ================= */}
        <div className="max-w-4xl mb-24 pr-4">
          <span className="font-mono text-[10px] tracking-widest text-[#778DA9] uppercase block mb-4">// CONTEXT & ROOTS</span>
          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] text-[#E0E1DD] mb-8 select-text">
            Rooted in West Africa, <br className="hidden md:inline" />
            <span className="italic font-semibold text-[#778DA9]">Assembling the Systems</span> of Tomorrow.
          </h2>
          <div className="w-16 h-[2px] bg-[#778DA9]/50 mb-8" />
          <p className="font-sans text-base md:text-xl text-[#778DA9] leading-relaxed select-text">
            Sankofa Labs is named after the sacred Ghanaian Adinkra symbol <strong>Sankofa</strong>—which translates to <em>"Go back and retrieve it."</em> It signifies learning from timeless, foundational laws of mathematics, craftsmanship, and human experiences to construct a bulletproof digital future.
          </p>
        </div>

        {/* ================= MISSION STATEMENT SECTION ================= */}
        <div className="border border-[#778DA9]/20 p-8 md:p-16 bg-[#1B263B]/20 mb-32 relative overflow-hidden select-none">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#778DA9]/5 rotate-45 translate-x-12 translate-y-[-48px]" />
          <span className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase block mb-4">OUR ULTIMATE PURSUIT</span>
          <h3 className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-[#E0E1DD] leading-tight select-text mb-6">
            "Our mission is to transform complex business challenges into elegant, resilient software that creates lasting global impact."
          </h3>
          <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed max-w-2xl select-text">
            We are built on the core belief that elite software is an art form. We partner with ambitious organizations worldwide to replace slow, heavy legacy structures with fast, modern digital architectures.
          </p>
        </div>

        {/* ================= TIMELINE / OUR STORY ================= */}
        <div className="mb-32">
          <div className="max-w-xl mb-16 select-text">
            <span className="font-mono text-[10px] text-[#778DA9] tracking-widest uppercase block mb-4">// CHRONICLES</span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#E0E1DD]">The Sankofa Evolution</h3>
            <p className="font-sans text-[#778DA9] text-xs md:text-sm leading-relaxed mt-2">A timeline highlighting our progression from a boutique design room to an elite engineering studio.</p>
          </div>

          <div className="relative border-l border-[#778DA9]/15 pl-6 md:pl-12 ml-4 flex flex-col gap-12 select-text">
            {TIMELINE_DATA.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline node dot */}
                <div className="absolute -left-[31px] md:-left-[55px] top-1.5 w-[9px] h-[9px] bg-[#E0E1DD] border-2 border-[#1B263B] rounded-none outline outline-4 outline-[#778DA9]/10" />
                
                <span className="font-serif text-xl md:text-2xl font-black text-[#E0E1DD] block mb-1">
                  {event.year} // <span className="font-sans text-[#778DA9] text-sm font-medium tracking-normal">{event.subtitle}</span>
                </span>
                
                <h4 className="font-serif text-lg font-bold text-[#778DA9] mb-3">{event.title}</h4>
                <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed max-w-3xl">
                  {event.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ================= VALUE PANELS (Interactive) ================= */}
        <div className="mb-32 grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-4 select-text">
            <span className="font-mono text-[10px] text-[#778DA9] tracking-widest uppercase block mb-4">// FOUNDATIONAL VALUES</span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#E0E1DD] mb-6">Our Foundational Doctrines</h3>
            <p className="font-sans text-[#778DA9] text-xs md:text-sm leading-relaxed mb-6">
              We stand firm on timeless principles that ensure our partnerships remain honest, highly productive, and visually stunning.
            </p>
            <div className="hidden lg:block text-[10px] font-mono text-[#778DA9]/40 tracking-wider uppercase bg-[#1B263B]/10 p-4 border border-[#778DA9]/10 select-none">
              * Click any value panel on the right to examine our approach *
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-4 select-none">
            {VALUES_DATA.map((val) => {
              const isOpen = activeValueId === val.id;
              return (
                <button
                  key={val.id}
                  onClick={() => setActiveValueId(val.id)}
                  className={`w-full text-left border p-6 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-6 transition-all duration-300  relative overflow-hidden ${
                    isOpen 
                      ? 'bg-[#1B263B]/60 border-[#778DA9] shadow-lg' 
                      : 'bg-[#1B263B]/15 border-[#778DA9]/15 hover:border-[#778DA9]/30 hover:bg-[#1B263B]/30'
                  }`}
                >
                  <div className="flex-1">
                    <span className="font-mono text-[9px] text-[#778DA9] tracking-widest block mb-2">{val.accentText}</span>
                    <h4 className="font-serif text-2xl font-bold text-[#E0E1DD] mb-4">{val.title}</h4>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed select-text pt-2 border-t border-[#778DA9]/10">
                            {val.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px] text-[#778DA9]">
                    <span>{isOpen ? 'COLLAPSE' : 'EXAMINE'}</span>
                    <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#E0E1DD]' : ''}`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= TEAM PHILOSOPHY SYSTEM ================= */}
        <div className="border border-[#778DA9]/15 p-8 md:p-12 bg-[#1B263B]/10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center select-text">
          <div className="lg:col-span-7">
            <span className="font-mono text-[10px] text-[#778DA9] tracking-widest uppercase block mb-4">// OPERATIONAL PHILOSOPHY //</span>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-[#E0E1DD] mb-6">Our Team Philosophy</h3>
            
            <p className="font-sans text-sm text-[#778DA9] leading-relaxed mb-8">
              We recruit and grow engineers under a strict, craftsmanship-first curriculum. No one simply "completes tasks"—we study problem-solving frameworks, analyze core system algorithms, compile optimized architectures, and read modern performance guidelines closely.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-[#E0E1DD] mb-1">01. Problem Solving</span>
                <p className="font-sans text-[11px] text-[#778DA9] leading-relaxed">Understanding the baseline bottleneck before introducing complexity.</p>
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-[#E0E1DD] mb-1">02. Craftsmanship</span>
                <p className="font-sans text-[11px] text-[#778DA9] leading-relaxed">Publishing highly readable clean code and pixel-perfect layouts.</p>
              </div>

              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold text-[#E0E1DD] mb-1">03. Heavy Learning</span>
                <p className="font-sans text-[11px] text-[#778DA9] leading-relaxed">Studying and deploying state of the art neural and routing standards daily.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-72 w-full border border-[#778DA9]/20 bg-[#0D1B2A] flex flex-col items-center justify-center p-8 text-center select-none overflow-hidden">
            {/* Visual geometry representation of craft standard */}
            <div className="absolute w-52 h-52 border border-[#778DA9]/10 animate-spin-slow rotate-45 flex items-center justify-center">
              <div className="w-36 h-36 border border-dashed border-[#778DA9]/25 flex items-center justify-center">
                <div className="w-20 h-20 border-2 border-[#778DA9]/40 rounded-full" />
              </div>
            </div>

            <div className="relative z-10">
              <span className="block font-serif text-lg font-bold text-[#E0E1DD] mb-2 uppercase tracking-wide">Sankofa Craft Standard</span>
              <p className="font-mono text-[9px] text-[#778DA9]">CRAFT_ID_GH_8923A // STRICT COMPILATION</p>
            </div>
            
            {/* Soft decorative badge */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#778DA9]/80" />
              <span className="font-mono text-[9px] text-[#778DA9]/80">ACCRA HQ STAGE // GHANA</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
