import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Self-Assessments',
  description: 'Confidential self-assessment questionnaires to help you understand your relationship with alcohol, from CONCERN in Chennai.',
  alternates: { canonical: '/assessments' },
};

export default function AssessmentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
