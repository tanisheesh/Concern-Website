import { expect, test } from './fixtures';

const MOSJE = '/gallery/ministry-of-social-justice-and-empowerment';

test('MoSJE album lists its nine sections and opens one', async ({ page }) => {
  await page.goto(MOSJE);
  const sections = page.locator(`main a[href^="${MOSJE}/"]`);
  await expect(sections).toHaveCount(9);
  // Only the folders: no photo viewer for files lying outside them.
  await expect(page.getByText(/Slide \d+ of/)).toHaveCount(0);
  await sections.filter({ hasText: 'Family Therapy' }).click();
  await expect(page).toHaveURL(`${MOSJE}/family-therapy`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Family Therapy');
  await expect(page.getByText('Slide 1 of 3')).toBeVisible();
});

test('a failed album load offers a retry', async ({ page }) => {
  let fail = true;
  await page.route('**/api/gallery/**', (route) =>
    fail ? route.fulfill({ status: 500, json: {} }) : route.fallback(),
  );
  await page.goto('/gallery/synopsis');
  await expect(page.getByText('Could not load this album')).toBeVisible();
  fail = false;
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.getByText('Slide 1 of 3')).toBeVisible();
});

test('unknown pages and albums return a real 404', async ({ request }) => {
  for (const path of ['/definitely-not-a-page', '/gallery/not-an-album', '/gallery/synopsis/not-a-section']) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
  expect((await request.get('/api/gallery/not-an-album')).status()).toBe(404);
});

test('robots.txt, sitemap.xml and llms.txt are served', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain('Sitemap: https://www.concernrehab.com/sitemap.xml');
  expect(robots).not.toMatch(/^Disallow:\s*\/\s*$/m);
  expect(await (await request.get('/sitemap.xml')).text()).toContain(`${MOSJE}/family-therapy`);
  expect(await (await request.get('/llms.txt')).text()).toContain('# CONCERN');
});

test('pages have their own title, canonical and social card', async ({ page, request }) => {
  await page.goto(`${MOSJE}/family-therapy`);
  await expect(page).toHaveTitle('Family Therapy | CONCERN');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `https://www.concernrehab.com${MOSJE}/family-therapy`,
  );
  for (const path of ['/', '/our-team', '/annual-reports-and-itr', '/gallery/synopsis']) {
    const html = await (await request.get(path)).text();
    const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
    expect(image, `og:image on ${path}`).toBeTruthy();
    const { pathname, search } = new URL(image!.replace(/&amp;/g, '&'));
    expect((await request.get(pathname + search)).headers()['content-type']).toContain('image/png');
  }
});
