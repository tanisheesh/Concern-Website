import type { Metadata } from 'next';

export const metadata: Metadata = {
  // The template is repeated here, or album titles below would lose the site name.
  title: { default: 'Photo & Video Gallery', template: '%s | CONCERN' },
  description: 'Photos and videos of CONCERN programmes, events, premises and activities, by programme and by year.',
  alternates: { canonical: '/gallery' },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
