/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Metadata } from 'next';
import PortfolioShowcase from '@/src/components/PortfolioShowcase';

export const metadata: Metadata = {
  title: 'Portfolio — Sankofa Labs',
  description:
    'Explore our full case study portfolio — bespoke software, mobile apps, and AI projects crafted by Sankofa Labs.',
};

export default function PortfolioPage() {
  return <PortfolioShowcase mode="full" />;
}
