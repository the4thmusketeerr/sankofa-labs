/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/src/components/Navbar';
import Footer from '@/src/components/Footer';

export const metadata: Metadata = {
  title: 'Sankofa Labs — Digital Craftsmanship',
  description:
    'Sankofa Labs designs and engineers bespoke software platforms, advanced web architectures, responsive mobile systems, and AI interfaces for ambitious businesses.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div
          id="sankofa-root-wrapper"
          className="min-h-screen bg-[#0D1B2A] text-[#E0E1DD] selection:bg-[#778DA9]/30 selection:text-white antialiased overflow-x-hidden relative"
        >
          {/* Absolute header background texture */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(27,38,59,0.3)_0%,transparent_100%)] pointer-events-none" />

          {/* Floating Navigation */}
          <Navbar />

          {/* Page Content */}
          <main id="primary-editorial-content" className="relative z-10 w-full">
            {children}
          </main>

          {/* Global Footer */}
          <Footer />
        </div>
      </body>
    </html>
  );
}
