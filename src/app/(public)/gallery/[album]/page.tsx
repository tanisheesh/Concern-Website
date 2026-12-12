import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AlbumCarousel from '@/components/album-carousel';
import SubAlbumGrid from '@/components/sub-album-grid';
import { isKnownAlbum, slugToTitle, SUB_ALBUMS } from '@/lib/albums';

type Props = { params: Promise<{ album: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { album } = await params;
  if (!isKnownAlbum(album)) return {};
  const title = slugToTitle(album);
  return {
    title,
    description: `View photos and videos from ${title} — Concern NGO Gallery`,
    alternates: { canonical: `/gallery/${album}` },
  };
}

export default async function AlbumPage({ params }: Props) {
  const { album } = await params;
  if (!isKnownAlbum(album)) notFound();

  const subAlbums = SUB_ALBUMS[album];

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <h1 className="mb-8 text-center text-3xl font-bold text-primary md:text-4xl">{slugToTitle(album)}</h1>
      {/* An album split into sections shows only its section folders, never loose files. */}
      {subAlbums
        ? <SubAlbumGrid albumSlug={album} subAlbums={subAlbums} />
        : <AlbumCarousel key={album} endpoint={`/api/gallery/${album}`} />}
      <div className="mt-8 text-center">
        <Link href="/gallery" className="underline text-primary hover:text-accent transition-colors">
          Back to Gallery
        </Link>
      </div>
    </div>
  );
}
