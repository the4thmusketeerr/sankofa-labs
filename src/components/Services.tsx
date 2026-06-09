'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_DATA } from '../data/agencyData';
import { Globe, Zap, Shield, Headphones, Brain, GraduationCap, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { ServiceItem } from '../types';

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  // Map icon names safely to Lucide components
  const renderIcon = (name: string, className: string = "w-6 h-6") => {
    switch (name) {
      case 'Globe': return <Globe className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'Headphones': return <Headphones className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      default: return <Globe className={className} />;
    }
  };

  return (
    <section id="services-section" className="py-24 md:py-32 px-6 md:px-12 xl:px-24 border-t border-[#778DA9]/10 relative overflow-hidden bg-[#0D1B2A]">
      {/* Background visual detail */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-[#1B263B]/10 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20 items-end">
          <div className="md:col-span-7">
            <span className="font-mono text-[10px] tracking-widest text-[#778DA9] uppercase block mb-4">// EXPERTISE & CAPABILITIES</span>
            <h2 className="font-serif text-4xl md:text-6xl font-bold text-[#E0E1DD] leading-tight">
              Bespoke Digital Solutions Tailored For Global Scaling.
            </h2>
          </div>
          <div className="md:col-span-5 md:pl-10">
            <p className="font-sans text-sm md:text-base text-[#778DA9] leading-relaxed">
              We reject standard solutions and cookie-cutter frameworks. Sankofa Labs combines foundational architectural perfection with cutting-edge innovations to engineer high-consequence tools.
            </p>
          </div>
        </div>

        {/* Staggered Asymmetrical Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12 items-stretch">
          {SERVICES_DATA.map((service, index) => {
            // Apply different staggered offsets and border/hover accents to create a visually memorable layout
            const indexOffsets = [
              'lg:translate-y-0',       // Web Dev
              'lg:translate-y-12',      // Mobile Dev (Offset Down)
              'lg:translate-y-6',       // UI UX (Offset Mid)
              'lg:translate-y-0',       // AI (Flat)
              'lg:translate-y-16',      // Cloud (Offset Down deep)
              'lg:translate-y-8',        // Custom (Offset Mid-high)
            ];

            const offsetClass = indexOffsets[index] || '';

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setSelectedService(service)}
                className={`group  border border-[#778DA9]/20 p-8 md:p-10 flex flex-col justify-between transition-all duration-300 relative overflow-hidden bg-[#1B263B]/35 hover:bg-[#1B263B]/80 hover:border-[#778DA9]/60 hover:shadow-2xl hover:shadow-[#0D1B2A] select-none ${offsetClass}`}
              >
                {/* Micro-interactive diagonal background accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#778DA9]/10 to-transparent translate-x-full translate-y-full group-hover:translate-x-12 group-hover:translate-y-[-12px] transition-transform duration-500 ease-out" />
                
                <div className="mb-12">
                  {/* Service Icon with soft glowing ring */}
                  <div className="w-12 h-12 flex items-center justify-center border border-[#778DA9]/30 text-[#778DA9] group-hover:text-[#E0E1DD] group-hover:border-[#E0E1DD] group-hover:bg-[#E0E1DD]/5 transition-all duration-300 mb-8 rounded-none">
                    {renderIcon(service.iconName)}
                  </div>

                  <span className="font-mono text-[9px] text-[#778DA9] block mb-2 tracking-widest uppercase">
                    0{index + 1} // CAPABILITY
                  </span>
                  
                  <h3 className="font-serif text-2xl font-bold text-[#E0E1DD] mb-4 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="font-sans text-[#778DA9] text-xs md:text-sm leading-relaxed group-hover:text-[#E0E1DD] transition-colors line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Interact trigger */}
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#778DA9] uppercase tracking-wider group-hover:text-[#E0E1DD] transition-colors leading-none self-start">
                  Read Case Study & Tech Stack
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Adjusting spacing to handle translating elements safely */}
        <div className="h-16 lg:h-24" />

        {/* Detailed Service Dialog (Micro-modal with beautiful enter/exit transition) */}
        <AnimatePresence>
          {selectedService && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-[#0D1B2A]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
              onClick={() => setSelectedService(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.95, y: 20, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl w-full bg-[#1B263B] border border-[#778DA9]/30 p-8 md:p-12 shadow-2xl relative cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-6 right-6 p-2 text-[#778DA9] hover:text-[#E0E1DD] transition-colors "
                >
                  <ArrowLeft className="w-5 h-5 inline mr-1" />
                  <span className="font-mono text-xs tracking-wider uppercase">Back</span>
                </button>

                <div className="w-12 h-12 flex items-center justify-center border border-[#778DA9]/40 text-[#778DA9] mb-8">
                  {renderIcon(selectedService.iconName)}
                </div>

                <span className="font-mono text-[10px] text-[#778DA9] tracking-widest uppercase block mb-2">Detailed Capability Overview</span>
                <h3 className="font-serif text-3xl font-bold text-[#E0E1DD] mb-6">{selectedService.title}</h3>
                
                <p className="font-sans text-base text-[#778DA9] leading-relaxed mb-8 select-text">
                  {selectedService.longDescription || selectedService.description}
                </p>

                <h4 className="font-mono text-[10px] text-[#778DA9] tracking-widest uppercase mb-4">ENGINEERING STACK</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="px-3 py-1.5 border border-[#778DA9]/20 bg-[#0D1B2A]/50 text-xs text-[#E0E1DD] font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
