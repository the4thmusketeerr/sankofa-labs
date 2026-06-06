'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, Check, Linkedin, Twitter, Github, Globe2, Sparkles, AlertCircle } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectDetails: '',
    serviceType: 'web-development'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    // In-line basic validation
    if (!formData.name || !formData.email || !formData.projectDetails) {
      setErrorMessage('Please feed in the core Name, Email, and Project Details fields.');
      return;
    }

    if (!formData.email.includes('@')) {
      setErrorMessage('Please input a functionally valid email coordinate.');
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury studio transaction (800ms)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', company: '', projectDetails: '', serviceType: 'web-development' });
    }, 1000);
  };

  return (
    <section id="contact-dialog-section" className="py-24 md:py-32 px-6 md:px-12 xl:px-24 bg-[#0D1B2A] relative overflow-hidden">
      
      {/* Background visual graphics */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#1B263B]/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 left-12 w-[500px] h-[500px] bg-[#415A77]/10 blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="mx-auto max-w-7xl relative z-10">
        
        {/* Split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* ============ LEFT COLUMN: CONTACT INFO & SOCIALS ============ */}
          <div className="select-text">
            <span className="font-mono text-[10px] tracking-widest text-[#778DA9] uppercase block mb-4">// COMMUNICATE & CONNECT</span>
            
            <h2 className="font-serif text-4xl sm:text-6xl font-bold text-[#E0E1DD] leading-none mb-8">
              Let’s Architect <br />
              <span className="italic font-semibold text-[#778DA9]">Something Real.</span>
            </h2>

            <div className="w-16 h-[2px] bg-[#778DA9]/50 mb-12" />

            <p className="font-sans text-sm md:text-base text-[#778DA9] leading-relaxed mb-12 max-w-lg">
              Have a high-scale design bottleneck? Interested in integrating customized neural models, or launching a scalable transaction ledger? Reach out to our engineers. Let’s start the blueprint conversation.
            </p>

            {/* Structured Contact Details */}
            <div className="flex flex-col gap-8 mb-16">
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#778DA9]/30 flex items-center justify-center text-[#778DA9]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-[#778DA9] uppercase tracking-wider mb-0.5">ESTABLISHED EMAIL CORRESPONDENCE</span>
                  <a href="mailto:hello@sankofalabs.io" className="font-serif text-lg text-[#E0E1DD] hover:text-[#778DA9] transition-colors ">
                    hello@sankofalabs.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#778DA9]/30 flex items-center justify-center text-[#778DA9]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-[#778DA9] uppercase tracking-wider mb-0.5">COMMUNICATIVE VOICE LINE</span>
                  <a href="tel:+233241234567" className="font-serif text-lg text-[#E0E1DD] hover:text-[#778DA9] transition-colors ">
                    +233 (0) 24 123 4567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-[#778DA9]/30 flex items-center justify-center text-[#778DA9]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-mono text-[9px] text-[#778DA9] uppercase tracking-wider mb-0.5">PHYSICAL HEADQUARTERS</span>
                  <span className="font-serif text-lg text-[#E0E1DD] block">
                    Liberation Road, Accra, Ghana
                  </span>
                  <span className="text-xs text-[#778DA9]">West Africa</span>
                </div>
              </div>

            </div>

            {/* Social Icons Links */}
            <div>
              <span className="block font-mono text-[9px] text-[#778DA9] uppercase tracking-wider mb-4">DIGITAL NETWORKS</span>
              <div className="flex items-center gap-3">
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 border border-[#778DA9]/20 flex items-center justify-center text-[#778DA9] hover:text-white hover:border-[#778DA9] transition-all  select-none"
                >
                  <Linkedin className="w-4 h-4" />
                </a>

                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 border border-[#778DA9]/20 flex items-center justify-center text-[#778DA9] hover:text-white hover:border-[#778DA9] transition-all  select-none"
                >
                  <Twitter className="w-4 h-4" />
                </a>

                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 border border-[#778DA9]/20 flex items-center justify-center text-[#778DA9] hover:text-white hover:border-[#778DA9] transition-all  select-none"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a 
                  href="https://google.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-10 h-10 border border-[#778DA9]/20 flex items-center justify-center text-[#778DA9] hover:text-white hover:border-[#778DA9] transition-all  select-none"
                >
                  <Globe2 className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* ============ RIGHT COLUMN: CONTACT FORM ============ */}
          <div className="w-full">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="contact-form-container"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="bg-[#1B263B]/20 border border-[#778DA9]/20 p-8 md:p-10 shadow-2xl relative"
                >
                  <span className="block font-mono text-[9px] text-[#778DA9] uppercase tracking-widest mb-6 select-none">
                    PROJECT SCOPE SELECTION FORM
                  </span>

                  {errorMessage && (
                    <div className="flex items-start gap-2.5 bg-red-950/40 border border-red-500/30 p-4 text-xs text-red-100 select-text mb-6">
                      <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="flex flex-col gap-6 select-text">
                    
                    {/* Choose Scope category dropdown */}
                    <div className="flex flex-col gap-1 text-left">
                      <label htmlFor="serviceType" className="font-mono text-[9px] text-[#778DA9] uppercase tracking-wider select-none">Primary Core Architecture Needed</label>
                      <select 
                        id="serviceType"
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        className="py-3 px-4 border border-[#778DA9]/25 bg-[#0D1B2A]/90 text-sm text-[#E0E1DD] font-sans focus:outline-none focus:border-[#778DA9] transition-colors rounded-none  w-full"
                      >
                        <option value="web-development">Web Engineering & Cloud (NextJS Core)</option>
                        <option value="mobile-apps">Native Mobile Synchronizations</option>
                        <option value="branding-systems">High-Concept Experience (UI/UX)</option>
                        <option value="machine-learning">Language Models & Intelligence Integrations</option>
                        <option value="bespoke-enterprise">Bespoke Architectural Engineering</option>
                      </select>
                    </div>

                    {/* Name Input */}
                    <div className="flex flex-col gap-1 text-left">
                      <label htmlFor="name" className="font-mono text-[9px] text-[#778DA9] uppercase tracking-wider select-none">Your Identity / Name *</label>
                      <input 
                        type="text" 
                        id="name"
                        name="name"
                        placeholder="John Doe" 
                        value={formData.name}
                        onChange={handleChange}
                        className="py-3 px-4 border border-[#778DA9]/25 bg-[#0D1B2A]/80 text-[#E0E1DD] text-sm focus:outline-none focus:border-[#778DA9] transition-colors rounded-none  w-full placeholder:text-[#778DA9]/50"
                        required
                      />
                    </div>

                    {/* Email Input */}
                    <div className="flex flex-col gap-1 text-left">
                      <label htmlFor="email" className="font-mono text-[9px] text-[#778DA9] uppercase tracking-wider select-none">Your Professional Email *</label>
                      <input 
                        type="email" 
                        id="email"
                        name="email"
                        placeholder="john@example.com" 
                        value={formData.email}
                        onChange={handleChange}
                        className="py-3 px-4 border border-[#778DA9]/25 bg-[#0D1B2A]/80 text-[#E0E1DD] text-sm focus:outline-none focus:border-[#778DA9] transition-colors rounded-none  w-full placeholder:text-[#778DA9]/50"
                        required
                      />
                    </div>

                    {/* Company Name */}
                    <div className="flex flex-col gap-1 text-left">
                      <label htmlFor="company" className="font-mono text-[9px] text-[#778DA9] uppercase tracking-wider select-none">Business / Organization Identity</label>
                      <input 
                        type="text" 
                        id="company"
                        name="company"
                        placeholder="e.g. Acme Org" 
                        value={formData.company}
                        onChange={handleChange}
                        className="py-3 px-4 border border-[#778DA9]/25 bg-[#0D1B2A]/80 text-[#E0E1DD] text-sm focus:outline-none focus:border-[#778DA9] transition-colors rounded-none  w-full placeholder:text-[#778DA9]/50"
                      />
                    </div>

                    {/* Project details area */}
                    <div className="flex flex-col gap-1 text-left">
                      <label htmlFor="projectDetails" className="font-mono text-[9px] text-[#778DA9] uppercase tracking-wider select-none">Project Obstacles & Scope Parameters *</label>
                      <textarea 
                        id="projectDetails"
                        name="projectDetails"
                        rows={5}
                        placeholder="Detail your system goals, scalability bottlenecks, or custom software integration requirements here..." 
                        value={formData.projectDetails}
                        onChange={handleChange}
                        className="py-3 px-4 border border-[#778DA9]/25 bg-[#0D1B2A]/80 text-[#E0E1DD] text-sm focus:outline-none focus:border-[#778DA9] transition-colors rounded-none  w-full placeholder:text-[#778DA9]/50 resize-y"
                        required
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full py-4 bg-[#E0E1DD] text-[#0D1B2A] text-xs font-mono font-bold tracking-widest uppercase overflow-hidden select-none  flex items-center justify-center gap-3"
                    >
                      {/* Interactive slide transition */}
                      <span className="absolute inset-0 bg-[#778DA9] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                      
                      <span className="relative z-10 flex items-center gap-2">
                        {isSubmitting ? 'PROCESSING BLUEPRINT...' : "LET'S TALK"}
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </button>

                  </form>
                </motion.div>
              ) : (
                /* Interactive Luxury Receipt Success card on valid submission */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-[#1B263B]/30 border border-green-500/20 px-8 py-12 md:p-12 text-center shadow-2xl relative select-text"
                >
                  <div className="w-16 h-16 border-2 border-green-500/30 text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-8 h-8" />
                  </div>

                  <span className="font-mono text-[9px] text-green-400 tracking-wider block mb-2 uppercase">TRANSMISSION ENCRYPTED & LOGGED</span>
                  <h3 className="font-serif text-3xl font-bold text-[#E0E1DD] mb-4">Sankofa Blueprint Logged.</h3>
                  
                  <p className="font-sans text-xs md:text-sm text-[#778DA9] leading-relaxed max-w-md mx-auto mb-8">
                    We appreciate your outreach. Our principal developer has cataloged your requirements. An encrypted proposal outline or voice schedule link will be dispatched to your coordinates within 12 standard business hours.
                  </p>

                  <div className="border-t border-[#778DA9]/10 pt-6 max-w-sm mx-auto flex items-center justify-between font-mono text-[9.5px] text-[#778DA9]">
                    <span>STATUS: PENDING_REVIEW</span>
                    <span>CODE: SANK_CNTACT_OK</span>
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-8 px-6 py-2.5 border border-[#778DA9]/30 text-xs text-[#E0E1DD] font-mono tracking-widest uppercase hover:bg-white hover:text-[#0D1B2A] transition-all  select-none"
                  >
                    Send Another Letter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
