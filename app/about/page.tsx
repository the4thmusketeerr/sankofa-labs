/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import AboutSection from '@/src/components/AboutSection';

export const metadata: Metadata = {
  title: 'About — Sankofa Labs',
  description:
    'Learn about our story, philosophy, and the team behind Sankofa Labs — a digital craftsmanship studio based in Accra, Ghana.',
};

export default function AboutPage() {
  return <AboutSection />;
}
