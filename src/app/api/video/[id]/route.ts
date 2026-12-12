import { NextRequest, NextResponse } from 'next/server';
import { driveErrorStatus, toWebStream } from '@/lib/drive-stream';
import { drive, withTimeout } from '@/lib/google-auth';
import { clientIp, rateLimit } from '@/lib/rate-limit';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!/^[a-zA-Z0-9_-]+$/.test(id)) {
    return new NextResponse('Invalid video ID', { status: 400 });
  }

  // A player sends several range requests while buffering and seeking.
  if (!rateLimit(`video:${clientIp(request)}`, 120, 60_000)) {
    return new NextResponse('Too many requests', { status: 429 });
  }

  try {
    const meta = await withTimeout(drive.files.get({ fileId: id, fields: 'mimeType, name, size' }));
    const { mimeType, name: fileName, size: fileSize } = meta.data;

    if (!mimeType?.startsWith('video/')) {
      return new NextResponse('File is not a video', { status: 400 });
    }

    const range = request.headers.get('range');

    if (range && fileSize) {
      const parts = range.replace(/bytes=/, '').split('-');
      const size = parseInt(fileSize, 10);
      // "bytes=-500" asks for the last 500 bytes.
      const start = parts[0] ? parseInt(parts[0], 10) : Math.max(size - parseInt(parts[1], 10), 0);
      const end = parts[0] && parts[1] ? Math.min(parseInt(parts[1], 10), size - 1) : size - 1;

      if (isNaN(start) || isNaN(end) || start < 0 || start > end) {
        return new NextResponse('Invalid range', { status: 416 });
      }

      const stream = await withTimeout(
        drive.files.get(
          { fileId: id, alt: 'media' },
          { responseType: 'stream', headers: { Range: `bytes=${start}-${end}` } }
        )
      );

      return new NextResponse(toWebStream(stream.data), {
        status: 206,
        headers: {
          'Content-Range': `bytes ${start}-${end}/${fileSize}`,
          'Accept-Ranges': 'bytes',
          'Content-Length': String(end - start + 1),
          'Content-Type': mimeType,
          'Cache-Control': 'public, max-age=3600',
        },
      });
    }

    const stream = await withTimeout(
      drive.files.get({ fileId: id, alt: 'media' }, { responseType: 'stream' })
    );

    const headers = new Headers({
      'Content-Type': mimeType,
      'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(fileName ?? 'video')}`,
      'Cache-Control': 'public, max-age=3600',
      'Accept-Ranges': 'bytes',
    });
    if (fileSize) headers.set('Content-Length', fileSize);

    return new NextResponse(toWebStream(stream.data), { headers });
  } catch (error) {
    console.error('Error serving video:', error);
    return new NextResponse('Failed to load video', { status: driveErrorStatus(error) });
  }
}
