import type { Metadata } from 'next';
import EmbedCalculator from '@/components/EmbedCalculator';

export const metadata: Metadata = { title: 'Working Holiday Tax Calculator 2026-27 (widget)' };

export default function EmbedWhmPage() {
  return <EmbedCalculator variant="whm" />;
}
