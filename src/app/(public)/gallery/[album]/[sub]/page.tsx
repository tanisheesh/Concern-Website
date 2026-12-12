import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AlbumCarousel from '@/components/album-carousel';
import { findSubAlbum, slugToTitle } from '@/lib/albums';

type Props = { params: Promise<{ album: string; sub: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { album, sub } = await params;
  const subAlbum = findSubAlbum(album, sub);
  if (!subAlbum) return {};
  return {
    title: subAlbum.title,
    description: `View photos and videos from ${subAlbum.title} — Concern NGO Gallery`,
    alternates: { canonical: `/gallery/${album}/${sub}` },
  };
}

export default async function SubAlbumPage({ params }: Props) {
  const { album, sub } = await params;
  const subAlbum = findSubAlbum(album, sub);
  if (!subAlbum) notFound();

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-8 text-center text-3xl font-bold text-primary md:text-4xl">{subAlbum.title}</h1>
      <AlbumCarousel key={`${album}/${sub}`} endpoint={`/api/gallery/${album}/${sub}`} />
      <div className="mt-8 text-center">
        <Link href={`/gallery/${album}`} className="underline text-primary hover:text-accent transition-colors">
          Back to {slugToTitle(album)}
        </Link>
      </div>
    </div>
  );
}
