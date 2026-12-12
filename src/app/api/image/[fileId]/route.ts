import { NextRequest, NextResponse } from 'next/server';
import { driveErrorStatus, toWebStream } from '@/lib/drive-stream';
import { drive, withTimeout } from '@/lib/google-auth';
import { clientIp, rateLimit } from '@/lib/rate-limit';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> }
) {
  const { fileId } = await params;

  if (!fileId || !/^[a-zA-Z0-9_-]+$/.test(fileId)) {
    return NextResponse.json({ error: 'Invalid file ID' }, { status: 400 });
  }

  // The Next.js image optimizer calls this route on behalf of many visitors.
  if (!rateLimit(`image:${clientIp(request)}`, 600, 60_000)) {
    return new NextResponse('Too many requests', { status: 429 });
  }

  try {
    const file = await withTimeout(drive.files.get({ fileId, fields: 'mimeType' }));
    const mimeType = file.data.mimeType;
    if (!mimeType?.startsWith('image/')) {
      return new NextResponse('File is not an image', { status: 404 });
    }

    const response = await withTimeout(
      drive.files.get({ fileId, alt: 'media' }, { responseType: 'stream' })
    );

    return new NextResponse(toWebStream(response.data), {
      headers: {
        'Content-Type': mimeType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Error fetching image:', error);
    return NextResponse.json({ error: 'Failed to fetch image' }, { status: driveErrorStatus(error) });
  }
}
