import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'About Dr. Arif Chowdhury',
  description:
    'Meet Dr. Arif Chowdhury, Ph.D. in Nanochemistry, with degrees in Chemistry from AMU and IIT Hyderabad and a Diploma in Applied Nutrition from VLCC Institute.',
  path: '/about',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
