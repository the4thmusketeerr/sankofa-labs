/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

'use client';

import { Compass, Heart, MapPin, Phone, Mail, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { useRouter } from 'next/navigation';

const footerNavItems = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'portfolio', label: 'Portfolio', href: '/portfolio' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/sankofalabs', Icon: Instagram },
  { id: 'twitter', label: 'Twitter / X', href: 'https://twitter.com/sankofalabs', Icon: Twitter },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/company/sankofalabs', Icon: Linkedin },
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com/sankofalabs', Icon: Facebook },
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
        <div className="grid grid-cols-12 gap-y-12 gap-x-4 md:gap-12 pb-16 border-b border-[#778DA9]/10">
          {/* Logo & Vision Block */}
          <div className="col-span-12 lg:col-span-5 flex flex-col items-start gap-6 select-text">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 flex items-center justify-center border-2 border-[#778DA9]">
                <img src="/logo.png" alt="SL Logo" className="w-full h-full object-contain" />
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

            
          </div>

          {/* Nav column 2: Contact Info */}
          <div className="col-span-6 sm:col-span-6 md:col-span-4 lg:col-span-3 select-text">
            <h4 className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase mb-4">
              // CONTACT INFO
            </h4>
            <div className="flex flex-col gap-3 font-mono text-[11px] text-[#778DA9]">
              <span className="flex items-start gap-2">
                <MapPin className="w-3 h-3 mt-0.5 shrink-0 text-[#415A77]" />
                <span className="break-words">123 Innovation Drive,<br />Accra, Ghana</span>
              </span>
              <span className="flex items-center gap-2">
                <Phone className="w-3 h-3 shrink-0 text-[#415A77]" />
                <a href="tel:+233201234567" className="hover:text-[#E0E1DD] transition-colors break-words">+233 20 123 4567</a>
              </span>
              <span className="flex items-center gap-2">
                <Mail className="w-3 h-3 shrink-0 text-[#415A77]" />
                <a href="mailto:info@sankofalabs.com" className="hover:text-[#E0E1DD] transition-colors break-all">info@sankofalabs.com</a>
              </span>
            </div>
          </div>

          {/* Nav column 3: Quick Links */}
          <div className="col-span-6 sm:col-span-3 md:col-span-4 lg:col-span-2">
            <h4 className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase mb-4">
              // QUICK LINKS
            </h4>
            <div className="flex flex-col gap-3">
              {footerNavItems.map((item) => (
                <button
                  key={`quick-${item.id}`}
                  onClick={() => navigate(item.href)}
                  className="text-left font-mono text-[11px] text-[#778DA9] hover:text-[#E0E1DD] transition-colors select-none w-fit"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Nav column 4: Social Media */}
          <div className="col-span-6 sm:col-span-3 md:col-span-4 lg:col-span-2">
            <h4 className="font-mono text-[9px] text-[#778DA9] tracking-widest uppercase mb-4">
              // SOCIAL MEDIA
            </h4>
            <div className="flex flex-col gap-3">
              {socialLinks.map(({ id, label, href, Icon }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-mono text-[11px] text-[#778DA9] hover:text-[#E0E1DD] transition-colors w-fit group"
                >
                  <Icon className="w-3.5 h-3.5 shrink-0 group-hover:text-[#E0E1DD] transition-colors" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Lower layout element */}
        <div className="pt-12 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[9.5px] text-[#778DA9] select-text">
          <div className="text-center md:text-left">
            <span>&copy; {currentYear} SANKOFA LABS. ALL RIGHTS RESERVED.</span>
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
