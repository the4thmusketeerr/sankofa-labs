/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  iconName: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  client: string;
  industry: 'FinTech' | 'HealthTech' | 'E-Commerce' | 'Logistics' | 'Education' | 'AI Tech';
  year: string;
  category: string;
  challenge: string;
  solution: string;
  outcome: string;
  mainImage: string;
  tags: string[];
  features?: string[];
  metrics?: { label: string; value: string };
}

export interface TimelineEvent {
  year: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ValueItem {
  id: string;
  title: string;
  accentText: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  description: string;
}
