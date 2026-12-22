import type { Metadata } from 'next';
import EmbedCalculator from '@/components/EmbedCalculator';

export const metadata: Metadata = { title: 'Income Tax Calculator 2026-27 (widget)' };

export default function EmbedIncomePage() {
  return <EmbedCalculator variant="resident" />;
}
