import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { SITE } from '@/lib/site';

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BRAND_GREEN = '#6a9f32'; // --primary in globals.css

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/images/concern-logo.png'), 'base64');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 56,
          backgroundColor: '#ffffff',
          borderBottom: `20px solid ${BRAND_GREEN}`,
        }}
      >
        <img src={`data:image/png;base64,${logo}`} alt="" width={840} />
        <div style={{ display: 'flex', fontSize: 40, color: '#1f2937', textAlign: 'center' }}>
          Addiction treatment and rehabilitation, Chennai
        </div>
      </div>
    ),
    size,
  );
}
