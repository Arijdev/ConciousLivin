import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Virtual Health Consultations',
  description:
    'Book a virtual health consultation with Dr. Arif Chowdhury for personalised nutrition, longevity, and metabolic health education.',
  path: '/consultation',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
