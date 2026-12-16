import { test as base, expect } from '@playwright/test';

const PIXEL = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);

export const MEDIA = [1, 2, 3].map((n) => ({
  id: `test-${n}`,
  name: `Test photo ${n}`,
  mimeType: 'image/jpeg',
  isVideo: false,
  url: `/api/image/test-${n}`,
}));

// CI has no Google Drive credentials, so Drive-backed and third-party requests are stubbed.
export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => sessionStorage.setItem('splashShown', '1'));
    await page.route('**/_vercel/**', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
    await page.route('**/_next/image**', (route) => route.fulfill({ contentType: 'image/png', body: PIXEL }));
    await page.route('**/api/image/**', (route) => route.fulfill({ contentType: 'image/png', body: PIXEL }));
    await page.route('**/api/gallery/**', (route) => route.fulfill({ json: MEDIA }));
    await page.route(/google\.com\/maps/, (route) =>
      route.fulfill({ contentType: 'text/html', body: '<html lang="en"><title>Map</title></html>' }),
    );
    await use(page);
  },
});

export { expect };
