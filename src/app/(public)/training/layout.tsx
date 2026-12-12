import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Training',
  description: 'Staff training, internships, training programmes and HR support on addiction, conducted by CONCERN in Chennai.',
  alternates: { canonical: '/training' },
};

export default function TrainingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
