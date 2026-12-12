// IndexNow ownership check for Bing and ChatGPT Search.
// Set INDEXNOW_KEY in the hosting environment to the same value as the GitHub variable.
export const dynamic = 'force-dynamic';

export function GET() {
  const key = process.env.INDEXNOW_KEY?.trim();
  if (!key) return new Response('Not Found', { status: 404 });

  return new Response(key, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
