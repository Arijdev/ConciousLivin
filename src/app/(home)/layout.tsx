import { pageMetadata } from '@/lib/seo';
import { getPageKeywords } from '@/lib/keywords';

export const metadata = pageMetadata({
  title: 'Conscious Living Health Academy | Dr. Arif Chowdhury',
  description:
    'Conscious Living Health Academy by Dr. Arif Chowdhury, Ph.D. in Nanochemistry, shares educational resources on nutrition, gut health, heart health, fasting, and wellbeing.',
  path: '/',
  ogImage: '/og-home.png',
  keywords: getPageKeywords('home'),
});

export default function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}