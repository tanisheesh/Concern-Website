import { NextRequest, NextResponse } from 'next/server';
import { findAlbumFolderId, listMedia } from '@/lib/gallery';
import { clientIp, rateLimit } from '@/lib/rate-limit';

export async function galleryResponse(request: NextRequest, albumSlug: string, subTitle?: string) {
  if (!rateLimit(`gallery:${clientIp(request)}`, 60, 60_000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  try {
    const folderId = await findAlbumFolderId(albumSlug, subTitle);
    if (!folderId) {
      return NextResponse.json({ error: 'Album not found' }, { status: 404 });
    }

    return NextResponse.json(await listMedia(folderId), {
      headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' },
    });
  } catch (error) {
    console.error('Gallery API error:', error);
    return NextResponse.json({ error: 'Failed to fetch album' }, { status: 500 });
  }
}
