import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Book a Consultation',
  description:
    'Schedule a secure virtual health consultation with Dr. Arif Chowdhury and choose the package that fits your wellbeing goals.',
  path: '/consultation/book',
  absoluteTitle: true,
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
