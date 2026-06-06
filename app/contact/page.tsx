/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import ContactSection from '@/src/components/ContactSection';

export const metadata: Metadata = {
  title: 'Contact — Sankofa Labs',
  description:
    'Start your project with Sankofa Labs. Reach out to our team to discuss your software, mobile, or AI project.',
};

export default function ContactPage() {
  return <ContactSection />;
}
