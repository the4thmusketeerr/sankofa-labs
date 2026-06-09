'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Code2, Sparkles, Terminal, Activity, Globe } from 'lucide-react';

interface HeroProps {
  onViewWork: () => void;
  onStartProject: () => void;
}

export default function Hero({ onViewWork, onStartProject }: HeroProps) {
  return (
    <section
      id="hero-banner-section"
      className="relative min-h-screen flex items-center justify-center pt-32 pb-20 px-6 md:px-12 xl:px-24 overflow-hidden"
    >
      {/* Editorial Decorative Coordinates Alignment (Anti-AI-Slop, keeping it humble and elegant) */}
      {/* <div className="absolute top-36 left-8 md:left-12 hidden lg:flex items-center gap-2 text-xs font-mono text-[#778DA9]/40 tracking-widest select-none">
        <span>LOC // ACCRA, GHANA</span>
        <span className="w-1.5 h-1.5 bg-[#415A77]/40 rounded-full" />
        <span>SANKOFA CORE v1.02</span>
      </div> */}

      <div className="absolute top-36 right-8 md:right-12 hidden lg:block text-xs font-mono text-[#778DA9]/40 tracking-widest select-none uppercase">
        ESTABLISHED 2026
      </div>

      {/* Grid background effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(119,141,169,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(119,141,169,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]pointer-events-none" />

      {/* Ambient gradient lights */}
      <div className="absolute top-1/4 left-1/4 w-[40rem] h-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1B263B]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[50rem] h-[50rem] translate-x-1/3 translate-y-1/3 rounded-full bg-[#415A77]/10 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        {/* Left Column: Asymmetrical Editorial Message */}
        <div className="lg:col-span-7 flex flex-col items-start justify-center">
          {/* Accent tag with a gorgeous staggered enter */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2.5 px-3 py-1.5 border border-[#778DA9]/20 bg-[#1B263B]/40 text-[#778DA9] font-mono text-[10px] uppercase tracking-widest mb-8"
          >
            <span>Pioneering Sustainable Digital Craft</span>
          </motion.div>

          {/* Large Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-7xl xl:text-8xl font-bold text-[#E0E1DD] tracking-tight leading-[0.95] mb-8"
          >
            Building Digital <br className="hidden md:inline" />
            Products Worth <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#778DA9] via-[#E0E1DD] to-[#415A77] italic font-semibold">
              Remembering.
            </span>
          </motion.h1>

          {/* Editorial Split bar decoration */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-24 h-[1px] bg-[#778DA9]/40 mb-8 origin-left"
          />

          {/* Supporting Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-sans text-lg md:text-xl text-[#778DA9] leading-relaxed max-w-xl mb-12 select-text"
          >
            We design and engineer bespoke software that helps ambitious
            businesses work smarter, move faster, and scale with purpose.
          </motion.p>

          {/* Buttons: Clean, Sharp corners, Hover translations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={onViewWork}
              className="group relative px-8 py-4 bg-[#E0E1DD] text-[#0D1B2A] text-xs font-mono tracking-widest uppercase font-bold overflow-hidden select-none"
            >
              <span className="absolute inset-0 bg-[#778DA9] translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center justify-center gap-2 group-hover:text-white transition-colors duration-300">
                View Our Work
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              onClick={onStartProject}
              className="group relative px-8 py-4 bg-transparent border border-[#778DA9] text-[#E0E1DD] text-xs font-mono tracking-widest uppercase overflow-hidden select-none"
            >
              <span className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative z-10 flex items-center justify-center gap-2">
                Start a Project
              </span>
            </button>
          </motion.div>
        </div>

        {/* Right Column: Layered Non-Stock Visual Composition */}
        <div className="lg:col-span-5 relative w-full aspect-[4/5] min-h-[460px] flex items-center justify-center select-none mt-8 lg:mt-0">
          {/* Card 1: Abstract Background Glow Ring */}
          <div className="absolute w-[90%] h-[90%] border border-[#778DA9]/10 rounded-none transform rotate-3 scale-95" />
          <div className="absolute w-[80%] h-[80%] border-2 border-dashed border-[#778DA9]/5 rounded-none transform -rotate-6 scale-100 animate-spin-slow" />

          {/* Card 2: Custom Dashboard Mockup Experience (No images, gorgeous SVG and stats) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute top-10 left-4 w-[85%] editorial-glass p-5 border border-[#778DA9]/20 shadow-2xl relative"
          >
            <div className="flex items-center justify-between border-b border-[#778DA9]/10 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#778DA9] animate-pulse" />
                <span className="font-mono text-[10px] text-[#E0E1DD] tracking-wider uppercase">
                  Sankofa Gateway Live
                </span>
              </div>
              <div className="flex gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              </div>
            </div>

            {/* Simulated Live Analytics Graphic Chart in pure CSS/SVG */}
            <div className="h-28 flex items-end gap-1 mb-4 pt-4 border-b border-[#778DA9]/10">
              {[34, 45, 23, 56, 78, 65, 92, 45, 87, 102, 65, 89, 94].map(
                (val, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{
                      duration: 1.2,
                      delay: 0.5 + idx * 0.05,
                      ease: "easeOut",
                    }}
                    className="flex-1 bg-gradient-to-t from-[#415A77]/40 to-[#778DA9] relative group"
                  >
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#0D1B2A] text-[8px] font-mono px-1 border border-[#778DA9]/30 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {val}ms
                    </div>
                  </motion.div>
                ),
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block text-[9px] font-mono text-[#778DA9] uppercase tracking-wider">
                  Sync Integrity
                </span>
                <span className="font-serif text-lg font-bold text-[#E0E1DD]">
                  99.98%
                </span>
              </div>
              <div>
                <span className="block text-[9px] font-mono text-[#778DA9] uppercase tracking-wider">
                  Response Latency
                </span>
                <span className="font-serif text-lg font-bold text-[#E0E1DD]">
                  18ms
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Floating Code Snippet Wrapper */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute bottom-6 right-2 w-[75%] bg-[#0D1B2A]/90 p-4 border border-[#778DA9]/30 shadow-2xl"
          >
            <div className="flex items-center gap-2 mb-3">
              <Terminal className="w-3.5 h-3.5 text-[#778DA9]" />
              <span className="font-mono text-[9px] text-[#778DA9] tracking-wider uppercase">
                sankofa-sync.ts
              </span>
            </div>
            <pre className="font-mono text-[9px] text-left text-blue-100/90 leading-relaxed overflow-x-hidden">
              <code className="block">
                <span className="text-[#a5d6ff]">const</span>{" "}
                <span className="text-[#79c0ff]">retrievePast</span> = () =&gt;
                &#123; <br />
                &nbsp;&nbsp;<span className="text-[#ff7b72]">return</span>{" "}
                <span className="text-[#79c0ff]">fetch</span>(
                <span className="text-[#a5d6ff]">"lessons"</span>); <br />
                &#125;; <br />
                <span className="text-[#a5d6ff]">const</span>{" "}
                <span className="text-[#79c0ff]">buildFuture</span> ={" "}
                <span className="text-[#ff7b72]">await</span>{" "}
                <span className="text-emerald-400">Sankofa</span>.
                <span className="text-[#79c0ff]">init</span>(&#123; <br />
                &nbsp;&nbsp;wisdom:{" "}
                <span className="text-[#79c0ff]">retrievePast</span>(), <br />
                &nbsp;&nbsp;scale:{" "}
                <span className="text-[#a5d6ff]">"infinite"</span> <br />
                &#125;);
              </code>
            </pre>
          </motion.div>

          {/* Small Float Badge 1: World Connection indicator */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-24 right-4 bg-[#1B263B] border border-[#778DA9]/20 px-3 py-1.5 flex items-center gap-1.5 shadow-lg"
          >
            <Globe
              className="w-3 h-3 text-[#778DA9] animate-spin"
              style={{ animationDuration: "10s" }}
            />
            <span className="font-mono text-[8.5px] text-[#E0E1DD] tracking-wider uppercase">
              LAGOS // ACCRA // LONDON
            </span>
          </motion.div>

          {/* Small Float Badge 2: Neural Active Model badge */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-28 left-0 bg-[#415A77]/40 border border-[#778DA9]/20 px-2.5 py-1 flex items-center gap-1.5"
          >
            <Code2 className="w-3 h-3 text-[#E0E1DD]" />
            <span className="font-mono text-[8px] text-[#E0E1DD] tracking-wider uppercase">
              INTELLIGENT AGENT v4
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
