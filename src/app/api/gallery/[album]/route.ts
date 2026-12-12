import { NextRequest, NextResponse } from 'next/server';
import { isKnownAlbum } from '@/lib/albums';
import { galleryResponse } from '@/lib/gallery-response';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ album: string }> }
) {
  const { album } = await params;
  if (!isKnownAlbum(album)) {
    return NextResponse.json({ error: 'Album not found' }, { status: 404 });
  }
  return galleryResponse(request, album);
}
