import { NextRequest, NextResponse } from 'next/server';
import { findSubAlbum } from '@/lib/albums';
import { galleryResponse } from '@/lib/gallery-response';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ album: string; sub: string }> }
) {
  const { album, sub } = await params;
  const subAlbum = findSubAlbum(album, sub);
  if (!subAlbum) {
    return NextResponse.json({ error: 'Album not found' }, { status: 404 });
  }
  return galleryResponse(request, album, subAlbum.title);
}
