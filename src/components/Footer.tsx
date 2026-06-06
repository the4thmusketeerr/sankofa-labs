/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { Compass, Sparkles, Heart } from 'lucide-react';
import { useRouter } from 'next/navigation';

const footerNavItems = [
  { id: 'home', label: 'Home Experience', href: '/' },
  { id: 'about', label: 'Our Story & Philosophy', href: '/about' },
  { id: 'portfolio', label: 'Case Study Portfolio', href: '/portfolio' },
  { id: 'contact', label: 'Contact Principal', href: '/contact' },
];

export default function Footer() {
  const router = useRouter();
  const currentYear = new Date().getFullYear();

  const navigate = (href: string) => {
    router.push(href);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="brand-marketing-footer"
      className="bg-[#0D1B2A] border-t border-[#778DA9]/10 pt-20 pb-12 px-6 md:px-12 xl:px-24 text-left select-none relative overflow-hidden"
    >
      {/* Absolute decorative back glow */}
      <div className="absolute bottom-0 right-10 w-[300px] h-[300px] bg-[#415A77]/5 blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl relative z-10">
        {/* Top Split Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#778DA9]/10">
          {/* Logo & Vision Block */}
          <div className="md:col-span-12 lg:col-span-5 flex flex-col items-start gap-6 select-text">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 flex items-center justify-center border-2 border-[#778DA9]">
                <span className="font-serif text-lg font-bold text-[#E0E1DD]">S</span>
                <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-[#778DA9]" />
                <div className="absolute -bottom-0.5 -left-0.5 w-1.5 h-1.5 bg-[#415A77]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg font-bold tracking-wider text-[#E0E1DD] uppercase">
                  Sankofa <span className="text-[#778DA9]">Labs</span>
                </span>
                <span className="text-[9px] font-mono tracking-widest text-[#778DA9] leading-none uppercase">
                  Digital Craftsmanship
                </span>
              </div>
            </div>

            <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed max-w-sm">
              We design and engineer bespoke software platforms, advanced web
              architectures, responsive mobile systems, and artificial
              intelligence interfaces for ambitious businesses ready to scale
              gracefully.
            </p>

            <span className="flex items-center gap-2 px-3 py-1.5 border border-[#778DA9]/15 bg-[#1B263B]/20 text-[#778DA9] text-[9.5px] font-mono uppercase tracking-widest">
              <Compass className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '24s' }} />
              <span>Accra HQ // Ready for Distributed Deployment</span>
            </span>
          </div>

          {/* Nav column 1: Portal Navigation */}
          <div className="col-span-6 md:col-span-4 lg:col-span-2">
            <h4 className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase mb-4">
              // DIRECTORY PORTALS
            </h4>
            <div className="flex flex-col gap-3">
              {footerNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.href)}
                  className="text-left font-serif text-sm text-[#778DA9] hover:text-[#E0E1DD] transition-colors  select-none w-fit"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Nav column 2: Capabilities menu */}
          <div className="col-span-6 md:col-span-4 lg:col-span-2">
            <h4 className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase mb-4">
              // CORE STACKS
            </h4>
            <div className="flex flex-col gap-3 font-mono text-[11px] text-[#778DA9]">
              <span className="hover:text-[#E0E1DD] transition-colors">TypeScript Architectures</span>
              <span className="hover:text-[#E0E1DD] transition-colors">React Native Mobile Sync</span>
              <span className="hover:text-[#E0E1DD] transition-colors">Gemini ML & AI Models</span>
              <span className="hover:text-[#E0E1DD] transition-colors">PostgreSQL Database Optimization</span>
              <span className="hover:text-[#E0E1DD] transition-colors">Google Cloud Containerization</span>
            </div>
          </div>

          {/* Nav column 3: Office hours */}
          <div className="col-span-12 md:col-span-4 lg:col-span-3 select-text">
            <h4 className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase mb-4">
              // COMMUNICATIVE HOURS
            </h4>
            <p className="font-sans text-xs text-[#778DA9] leading-relaxed mb-4">
              Monday through Friday <br />
              09:00 AM – 06:00 PM GMT
            </p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#E0E1DD]">
              <Sparkles className="w-3 h-3 text-[#778DA9]" />
              <span>Awwwards Inspired Craft</span>
            </span>
          </div>
        </div>

        {/* Lower layout element */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[9.5px] text-[#778DA9] select-text">
          <div className="text-center md:text-left">
            <span>&copy; {currentYear} SANKOFA LABS. ALL REVERSED RIGHTS PRESERVED.</span>
            <span className="block md:inline md:ml-4 text-[8px] tracking-wide text-[#778DA9]/50">
              LEARNED FROM THE PAST, ENGINEERING THE SCALABLE FUTURE.
            </span>
          </div>

          <div className="flex items-center gap-1.5 select-none text-[9px] tracking-wider text-[#778DA9]">
            <span>Engineered with pure craftsmanship</span>
            <Heart className="w-3 h-3 text-red-500/80 animate-pulse fill-red-500/80" />
            <span>in Accra, Ghana</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
