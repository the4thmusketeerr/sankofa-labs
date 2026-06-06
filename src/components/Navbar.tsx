/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';
import { useRouter, usePathname } from 'next/navigation';

const navItems = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
  { id: 'contact', label: 'Contact', href: '/contact' },
] as const;

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (href: string) => {
    router.push(href);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="fixed top-0 left-0 w-full z-40 px-4 md:px-8 pt-4 md:pt-6 pointer-events-none">
      <nav
        id="main-navigation-bar"
        className={`mx-auto max-w-7xl w-full flex items-center justify-between transition-all duration-300 rounded-none border pointer-events-auto ${
          scrolled
            ? 'py-3 px-6 editorial-glass editorial-glow'
            : 'py-5 px-6 bg-transparent border-transparent'
        }`}
      >
        {/* Brand Logo */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-3  group select-none"
        >
          <div className="relative w-9 h-9 flex items-center justify-center border-2 border-[#778DA9] transition-transform duration-500 group-hover:rotate-45">
            <span className="font-serif text-lg font-bold text-[#E0E1DD] group-hover:-rotate-45 transition-transform duration-500">
              S
            </span>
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

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.href)}
                className={`relative px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors duration-300 select-none ${
                  active ? 'text-[#E0E1DD]' : 'text-[#778DA9] hover:text-[#E0E1DD]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    className="absolute inset-0 border-b-2 border-[#778DA9]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate('/contact')}
            className="group relative px-5 py-2.5 bg-transparent border border-[#778DA9] text-xs font-mono tracking-widest uppercase transition-all duration-300 hover:text-[#0D1B2A] select-none"
          >
            <span className="absolute inset-0 bg-[#E0E1DD] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out -z-10" />
            <span className="relative z-10 flex items-center gap-2">
              Start Project
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform duration-300" />
            </span>
          </button>
        </div>

        {/* Mobile Trigger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#E0E1DD] focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute left-4 right-4 mt-2 p-6 editorial-glass rounded-none border border-[#778DA9]/20 shadow-2xl flex flex-col gap-6 md:hidden pointer-events-auto"
          >
            <div className="flex flex-col gap-4">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.href)}
                    className={`text-left font-serif text-2xl font-bold py-2 border-b border-[#778DA9]/10 flex items-center justify-between ${
                      active ? 'text-[#E0E1DD]' : 'text-[#778DA9]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <Compass
                      className={`w-5 h-5 transition-transform duration-300 ${
                        active ? 'rotate-45 text-[#778DA9]' : 'opacity-0'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => navigate('/contact')}
              className="w-full py-4 text-center text-xs font-mono tracking-widest bg-[#E0E1DD] text-[#0D1B2A] uppercase hover:bg-transparent hover:text-[#E0E1DD] hover:border hover:border-[#778DA9] transition-all duration-300"
            >
              Start Project
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
