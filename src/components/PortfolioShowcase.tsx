'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PORTFOLIO_DATA } from '../data/agencyData';
import { PortfolioProject } from '../types';
import { ArrowRight, ArrowLeft, Filter, Sparkles, AlertCircle, HeartCrack, ChevronRight } from 'lucide-react';
import { useRouter } from 'next/navigation';


interface PortfolioShowcaseProps {
  mode: 'featured' | 'full';
  onSelectProject?: (project: PortfolioProject) => void;
}

export default function PortfolioShowcase({ mode, onSelectProject }: PortfolioShowcaseProps) {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // List of unique categories derived from data
  const categories = ['All', 'FinTech', 'HealthTech', 'E-Commerce', 'Logistics', 'Education'];

  // Filter projects
  const filteredProjects = activeCategory === 'All'
    ? PORTFOLIO_DATA
    : PORTFOLIO_DATA.filter(project => project.industry === activeCategory);

  // Horizontal scroll buttons helper
  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  if (mode === 'featured') {
    return (
      <section id="featured-work-showcase" className="py-24 md:py-32 px-6 md:px-12 xl:px-24 border-t border-[#778DA9]/10 relative overflow-hidden bg-[#0D1B2A]">
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#415A77]/5 blur-[120px] pointer-events-none" />
        
        <div className="mx-auto max-w-7xl">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="font-mono text-[10px] tracking-widest text-[#778DA9] uppercase block mb-4">// CRAFT SPECTRUM</span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-[#E0E1DD] leading-tight">
                Featured Case Studies
              </h2>
            </div>
            
            {/* Horizontal Control Triggers */}
            <div className="flex items-center gap-4 mt-8 md:mt-0 select-none">
              <button 
                onClick={() => handleScroll('left')}
                className="w-12 h-12 flex items-center justify-center border border-[#778DA9]/30 text-[#778DA9] hover:text-[#E0E1DD] hover:border-[#E0E1DD] transition-all "
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => handleScroll('right')}
                className="w-12 h-12 flex items-center justify-center border border-[#778DA9]/30 text-[#778DA9] hover:text-[#E0E1DD] hover:border-[#E0E1DD] transition-all "
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Draggable/Scrollable strip */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {PORTFOLIO_DATA.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                className="min-w-[290px] sm:min-w-[420px] md:min-w-[600px] lg:min-w-[700px] bg-[#1B263B]/20 border border-[#778DA9]/15 p-6 md:p-8 snap-start flex flex-col md:flex-row gap-8 group select-none relative"
                whileHover={{ borderColor: 'rgba(119,141,169,0.35)' }}
              >
                {/* Image panel with subtle zoom on hover */}
                <div className="w-full md:w-[45%] h-64 md:h-auto min-h-[220px] relative overflow-hidden bg-[#0D1B2A]">
                  <img 
                    src={project.mainImage} 
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/70 via-transparent to-transparent opacity-85" />
                  
                  {/* Category Accent Badge */}
                  <div className="absolute top-4 left-4 px-2.5 py-1 bg-[#0D1B2A]/90 border border-[#778DA9]/30 font-mono text-[9px] text-[#E0E1DD] tracking-wide uppercase">
                    {project.industry}
                  </div>
                </div>

                {/* Info Text */}
                <div className="w-full md:w-[55%] flex flex-col justify-between py-2">
                  <div>
                    <span className="font-mono text-[9px] text-[#778DA9] tracking-widest block mb-1">
                      PROJECT 0{idx + 1}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#E0E1DD] leading-tight mb-4 group-hover:text-white transition-colors">
                      {project.title.split(':')[0]}
                    </h3>
                    <p className="font-sans text-[#778DA9] text-xs md:text-sm leading-relaxed mb-6 line-clamp-4">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    {/* Tags List */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="px-2 py-0.5 bg-[#0D1B2A]/50 border border-[#778DA9]/10 rounded-none font-mono text-[8px] text-[#778DA9]">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#778DA9]/10 flex items-center justify-between">
                      <span className="font-mono text-[9px] text-[#778DA9] uppercase tracking-wider">
                        Client: <strong className="text-[#E0E1DD] font-semibold">{project.client}</strong>
                      </span>
                      {onSelectProject && (
                        <button 
                          onClick={() => onSelectProject(project)}
                          className="flex items-center gap-1 font-mono text-[10px] text-[#778DA9] hover:text-[#E0E1DD] uppercase tracking-wider transition-colors "
                        >
                          Deep Dive <ChevronRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Final card linking to full portfolio */}
            <div className="min-w-[280px] sm:min-w-[340px] border border-dashed border-[#778DA9]/20 flex flex-col items-center justify-center p-8 text-center snap-end bg-[#1B263B]/5">
              <Sparkles className="w-8 h-8 text-[#778DA9]/50 mb-6" />
              <h3 className="font-serif text-xl font-bold text-[#E0E1DD] mb-2">Explore More Innovation</h3>
              <p className="font-sans text-xs text-[#778DA9] leading-relaxed max-w-[220px] mb-6">
                Our portfolio covers FinTech, Healthcare automation, cross-border e-commerce systems and much more.
              </p>
              {onSelectProject && (
                <button 
                  onClick={() => {
                    const firstProj = PORTFOLIO_DATA[0];
                    if (firstProj) onSelectProject(firstProj);
                  }}
                  className="px-5 py-2.5 bg-transparent border border-[#778DA9] text-xs font-mono tracking-widest text-[#E0E1DD] uppercase hover:bg-[#E0E1DD] hover:text-[#0D1B2A] transition-all "
                >
                  View Case Studies
                </button>
              )}
            </div>
          </div>

        </div>
      </section>
    );
  }

  // PORTFOLIO FULL PAGE MODE
  return (
    <section id="full-portfolio" className="py-32 px-6 md:px-12 xl:px-24 min-h-screen bg-[#0D1B2A]">
      <div className="mx-auto max-w-7xl">
        
        {/* Page Head */}
        <div className="text-center md:text-left max-w-3xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 border border-[#778DA9]/20 bg-[#1B263B]/40 text-[#778DA9] font-mono text-[9px] uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#778DA9]" />
            <span>Showcase of Engineering Excellence</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-[#E0E1DD] leading-[1.1] mb-6"
          >
            Digital Products Built to Last.
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-base md:text-lg text-[#778DA9] leading-relaxed select-text"
          >
            Explore our comprehensive gallery of real-world software applications, high-performance backends, and smart AI platforms. Each item details true operational challenges, client profiles, and measurable growth metrics.
          </motion.p>
        </div>

        {/* Filter Navigation Menu - Desktop and Mobile compatible */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-16 border-b border-[#778DA9]/10 pb-6 select-none">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs font-mono tracking-wider uppercase transition-all duration-300 rounded-none  ${
                  isActive 
                    ? 'bg-[#E0E1DD] text-[#0D1B2A] font-bold' 
                    : 'text-[#778DA9] hover:text-[#E0E1DD] border border-transparent hover:border-[#778DA9]/20'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry / Asymmetric Project List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isExpanded = expandedProjectId === project.id;
              
              // Apply asymmetrical spacing classes to evoke editorial magazine standard
              const isTall = index % 2 === 1;

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  key={project.id}
                  className={`border border-[#778DA9]/20 bg-[#1B263B]/25 p-6 md:p-8 flex flex-col justify-between group h-full relative ${
                    isTall ? 'lg:mt-8' : ''
                  }`}
                >
                  <div>
                    {/* Project Master Image */}
                    <div className="aspect-[16/10] overflow-hidden bg-[#0D1B2A] relative mb-8">
                      <img 
                        src={project.mainImage} 
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D1B2A]/60 to-transparent" />
                      
                      {/* Metric Stat Overlay Badge */}
                      {project.metrics && (
                        <div className="absolute bottom-4 right-4 bg-[#0D1B2A]/90 border border-[#778DA9]/30 p-3 flex flex-col items-end">
                          <span className="text-[9px] font-mono text-[#778DA9] uppercase tracking-widest">{project.metrics.label}</span>
                          <span className="font-serif text-lg font-bold text-[#E0E1DD] leading-none mt-1">{project.metrics.value}</span>
                        </div>
                      )}

                      <div className="absolute top-4 left-4 px-3 py-1 bg-[#0D1B2A]/90 border border-[#778DA9]/20 text-[10px] font-mono tracking-widest text-[#E0E1DD] uppercase">
                        {project.industry}
                      </div>
                    </div>

                    {/* Metadata strip */}
                    <div className="flex items-center justify-between text-xs font-mono text-[#778DA9] mb-4">
                      <span>CLIENT: {project.client}</span>
                      <span>YEAR: {project.year}</span>
                    </div>

                    {/* Title */}
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#E0E1DD] leading-tight mb-4 group-hover:text-white transition-colors">
                      {project.title}
                    </h2>

                    {/* Intro */}
                    <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed mb-6 select-text">
                      {project.challenge}
                    </p>

                    {/* Expandable Case Study Details (Challenge, Solution, Outcome) */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.4 }}
                          className="overflow-hidden border-t border-[#778DA9]/15 pt-6 mt-6 flex flex-col gap-6"
                        >
                          <div>
                            <span className="font-mono text-[9px] text-[#778DA9] uppercase tracking-widest block mb-2">The Solution Implementation</span>
                            <p className="font-sans text-xs md:text-sm text-[#E0E1DD] leading-relaxed select-text">
                              {project.solution}
                            </p>
                          </div>

                          <div>
                            <span className="font-mono text-[9px] text-[#778DA9] uppercase tracking-widest block mb-2">The Technical Outcome</span>
                            <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed select-text">
                              {project.outcome}
                            </p>
                          </div>

                          {project.features && (
                            <div>
                              <span className="font-mono text-[9px] text-[#778DA9] uppercase tracking-widest block mb-3">Key Technical Delivery</span>
                              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {project.features.map((feat, idx) => (
                                  <li key={idx} className="text-[11px] font-mono text-[#E0E1DD] flex items-start gap-2 select-text">
                                    <span className="text-[#778DA9] mt-0.5">//</span>
                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Trigger Case expansion */}
                  <div className="mt-8 pt-4 border-t border-[#778DA9]/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span 
                          key={tag} 
                          className="px-2 py-0.5 border border-[#778DA9]/15 bg-[#0D1B2A]/30 text-[9px] text-[#778DA9] font-mono rounded-none"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                      className="px-4 py-2 border border-[#778DA9]/30 text-xs font-mono tracking-widest uppercase hover:bg-[#E0E1DD] hover:text-[#0D1B2A] transition-all  select-none"
                    >
                      {isExpanded ? 'Collapse Case' : 'Read Full Case'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic bottom CTA for custom projects */}
        <div className="mt-32 text-center max-w-xl mx-auto border border-dashed border-[#778DA9]/20 p-8 md:p-12 background-glass">
          <h2 className="font-serif text-3xl font-semibold mb-3 text-[#E0E1DD]">Interested in Collaborative Scaling?</h2>
          <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed mb-8">
            Tell us about your business bottleneck or legacy technical blocker. Let’s construct high-fidelity software built on sound architectural pillars together.
          </p>
          <button
          onClick={() => router.push('/contact')}
            className="px-8 py-4 bg-[#E0E1DD] text-[#0D1B2A] hover:bg-transparent hover:text-white hover:border hover:border-[#778DA9] transition-all font-mono text-xs tracking-widest uppercase "
          >
            Start Project Dialogue
          </button>
        </div>

      </div>
    </section>
  );
}
