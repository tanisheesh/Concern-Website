import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'The medical team, management staff, technical supporters and well-wishers behind CONCERN, an addiction rehabilitation NGO in Chennai.',
  alternates: { canonical: '/our-team' },
};

export default function OurTeamLayout({ children }: { children: React.ReactNode }) {
  return children;
}
