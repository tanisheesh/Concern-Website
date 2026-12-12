import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Therapies We Offer',
  description: 'Detoxification, psychotherapy, cognitive behaviour therapy, group, family and child counselling offered by CONCERN in Chennai.',
  alternates: { canonical: '/therapy' },
};

export default function TherapyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
