import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sanctuary',
  description: 'CONCERN Sanctuary, a centre for acute psychiatric, geriatric and palliative care for men and women in Chennai.',
  alternates: { canonical: '/sanctuary' },
};

export default function SanctuaryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
