/* global document, getComputedStyle */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { chromium } from '@playwright/test';
import './build.mjs';

const index = new URL('./dist/index.html', import.meta.url);
assert.deepEqual(readdirSync(new URL('.', index)).sort(), [
  '_headers',
  'client-handover-checklist',
  'delivery-feedback.png',
  'delivery-review.png',
  'enquiry.js',
  'index.html',
  'journal-v3.png',
  'robots.txt',
  'scope-review.png',
  'service.css',
]);
assert.deepEqual(readdirSync(new URL('client-handover-checklist/', index)), ['index.html']);
assert.equal(
  createHash('sha256')
    .update(readFileSync(new URL('delivery-review.png', index)))
    .digest('hex'),
  '1c3186895134cecb11fd80636aff8e31310fbe6bad1a5eb811bfdc7c779f7b54',
);
assert.equal(
  createHash('sha256')
    .update(readFileSync(new URL('journal-v3.png', index)))
    .digest('hex'),
  '4e84301ab7fa39a2f9a80e65eebd8b494d04677149224608304f972083cd47bd',
);
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || undefined });
const files = new Set(readdirSync(new URL('.', index)));
files.delete('client-handover-checklist');
files.add('client-handover-checklist/index.html');
const types = {
  html: 'text/html',
  js: 'text/javascript',
  css: 'text/css',
  png: 'image/png',
  txt: 'text/plain',
};
// A loopback origin exercises the same secure-context clipboard API as the HTTPS site.
const server = createServer((req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname.slice(1);
  const name = !path || path.endsWith('/') ? path + 'index.html' : path;
  if (!files.has(name)) return res.writeHead(404).end();
  res.writeHead(200, { 'Content-Type': types[name.split('.').pop()] });
  res.end(readFileSync(new URL(name, index)));
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = process.argv.includes('--live')
  ? 'https://www.clientopsjournal.com/'
  : `http://127.0.0.1:${server.address().port}/`;
const address = 'support@clientopsjournal.com';
const subject = 'ClientOps Tracker installation quote';
const tracker = 'https://truvisits.app/js/script.js';
async function checkAnalytics(page, scripts, goals) {
  assert.deepEqual(
    await page
      .locator('script:not([type="application/ld+json"])')
      .evaluateAll((els) => els.map((el) => el.getAttribute('src'))),
    [...scripts, tracker],
  );
  assert.equal(
    await page
      .locator(`head script[defer][data-site="pk_0622e842d02d9f8275bf86d4"][src="${tracker}"]`)
      .count(),
    1,
  );
  assert.deepEqual(
    await page
      .locator('[data-truvisits-goal]')
      .evaluateAll((els) => els.map((el) => el.dataset.truvisitsGoal)),
    goals,
  );
}
const output = process.env.QUOTE_EVIDENCE;
if (output) mkdirSync(output, { recursive: true });
try {
  for (const [width, height, colorScheme] of [
    [390, 844, 'dark'],
    [1440, 1000, 'light'],
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, colorScheme });
    // Keep synthetic clicks and test visits out of the production analytics account.
    await page.route(tracker, (route) =>
      route.fulfill({ contentType: 'text/javascript', body: '' }),
    );
    const response = await page.goto(url);
    assert.equal(response.status(), 200);
    assert.doesNotMatch(response.headers()['x-robots-tag'] || '', /noindex|none/i);
    assert.equal(await page.title(), 'ClientOps Tracker | Client sign-off for software agencies');
    assert.equal(
      await page.locator('link[rel=canonical]').getAttribute('href'),
      'https://www.clientopsjournal.com/',
    );
    assert.equal(
      await page
        .locator('meta[name=robots][content*=noindex i], meta[name=googlebot][content*=noindex i]')
        .count(),
      0,
    );
    const software = JSON.parse(
      await page.locator('script[type="application/ld+json"]').textContent(),
    );
    assert.equal(software.name, 'ClientOps Tracker');
    assert.equal(software.author.name, 'Eden Cirakoglu');
    const robots = await page.request.get(url + 'robots.txt');
    assert.equal(robots.status(), 200);
    assert.match(robots.headers()['content-type'], /text\/plain/);
    assert.match(await robots.text(), /User-agent: \*\s+Allow: \/\s*$/);
    assert.equal(
      await page.getByRole('heading', { level: 1 }).innerText(),
      'Know what shipped and what your client signed off.',
    );
    assert.equal(await page.locator('form,iframe').count(), 0);
    await checkAnalytics(
      page,
      ['enquiry.js'],
      [
        'walkthrough',
        'enquiry',
        'selfhost',
        'checklist',
        'selfhost',
        'enquiry',
        'installation',
        'gmail-installation',
        'copy',
        'github',
      ],
    );
    assert.equal(
      await page.getByRole('link', { name: 'Try the walkthrough' }).getAttribute('href'),
      'https://proud-credit-1b94.eden-cirakoglu.workers.dev/',
    );
    assert(
      await page.locator('header img').evaluate((img) => img.complete && img.naturalWidth === 240),
    );
    assert(await page.locator('html').evaluate((root) => root.scrollWidth <= root.clientWidth));
    await page
      .locator('.delivery-shot img')
      .first()
      .evaluate((el) => el.decode());
    assert(await page.locator(width < 768 ? '.shot-mobile' : '.shot-wide').isVisible());
    if (output) await page.screenshot({ path: join(output, `home-${width}.png`) });
    await page.getByRole('link', { name: 'Get help with a handover' }).click();
    assert.equal(new URL(page.url()).hash, '#enquiry');
    const mail = page.getByRole('link', { name: 'Email Eden', exact: true });
    const gmail = page.getByRole('button', { name: 'Open in Gmail' });
    const gmailUrl = 'https://mail.google.com/**';
    await page.route(gmailUrl, (route) => route.fulfill({ status: 204 }));
    const copy = page.getByRole('button', { name: 'Copy email address' });
    const feedback = page.getByRole('status');
    const body =
      "Hi Eden,\r\n\r\nOur agency:\r\nWhat we'd like help with:\r\nWhen we'd like to start:";
    let compose;
    await page.getByRole('radio', { name: 'Assisted installation' }).focus();
    for (const expected of [subject, 'ClientOps Tracker handover review', subject]) {
      if (compose) await page.keyboard.press('ArrowRight');
      const goal = expected === subject ? 'installation' : 'review';
      assert.equal(await mail.getAttribute('data-truvisits-goal'), goal);
      assert.equal(await gmail.getAttribute('data-truvisits-goal'), 'gmail-' + goal);
      assert.equal(await page.locator('a[href^="https://mail.google.com/"]').count(), 0);
      const contact = new URL(await mail.getAttribute('href'));
      assert.equal(contact.protocol, 'mailto:');
      assert.equal(contact.pathname, address);
      assert.deepEqual(Object.fromEntries(contact.searchParams), { subject: expected, body });
      const request = page.waitForRequest(gmailUrl);
      await gmail.click();
      compose = new URL((await request).url());
      assert.equal(compose.origin + compose.pathname, 'https://mail.google.com/mail/');
      assert.deepEqual(Object.fromEntries(compose.searchParams), {
        view: 'cm',
        fs: '1',
        to: address,
        su: expected,
        body,
      });
      await page.getByRole('radio', { checked: true }).focus();
    }
    assert.equal(await page.locator('#enquiry-address').innerText(), address);
    assert.notEqual(
      await page.locator('#enquiry-address').evaluate((el) => getComputedStyle(el).userSelect),
      'none',
    );
    assert(
      await page
        .getByText('If no email app opens, use Gmail or copy the address.', { exact: true })
        .isVisible(),
    );
    // Model the no-handler outcome without dispatching to a personal OS mail application.
    await mail.evaluate((el) =>
      el.addEventListener('click', (event) => event.preventDefault(), { once: true }),
    );
    await mail.focus();
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#enquiry');
    assert.equal(await feedback.innerText(), '');
    await page.keyboard.press('Tab');
    assert(
      await gmail.evaluate((el) => el === document.activeElement && el.matches(':focus-visible')),
    );
    await page.keyboard.press('Tab');
    assert(
      await copy.evaluate((el) => el === document.activeElement && el.matches(':focus-visible')),
    );
    await page
      .context()
      .grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(url).origin });
    await page.keyboard.press('Space');
    await page.getByText('Email address copied', { exact: true }).waitFor();
    assert.equal(await feedback.innerText(), 'Email address copied');
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), address);
    await page.evaluate(() => {
      Object.defineProperty(navigator.clipboard, 'writeText', {
        value: async () => {
          throw new DOMException('Denied', 'NotAllowedError');
        },
      });
    });
    await page.keyboard.press('Enter');
    assert.equal(await feedback.innerText(), `Select ${address} and copy it manually.`);
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', { value: undefined });
    });
    await copy.click();
    assert.equal(await feedback.innerText(), `Select ${address} and copy it manually.`);
    // Verify keyboard navigation without signing in to Google or sending mail.
    await page.route(gmailUrl, (route) =>
      route.fulfill({ status: 200, body: 'Compose destination' }),
    );
    await gmail.focus();
    await page.keyboard.press('Enter');
    await page.waitForURL(compose.href);
    await page.goto(url);
    await page.locator('summary').click();
    for (const img of await page.locator('figure img').all())
      await img.evaluate(async (element) => {
        await element.decode();
      });
    await page.goto(url);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').textContent(), 'Skip to main content');
    await page.keyboard.press('Enter');
    assert.equal(new URL(page.url()).hash, '#main');
    await page.getByRole('link', { name: 'Ask about a handover review' }).click();
    assert(await page.getByRole('radio', { name: 'Review my existing setup' }).isChecked());
    await page.getByRole('link', { name: 'Use the free client handover checklist' }).click();
    assert.equal(new URL(page.url()).pathname, '/client-handover-checklist/');
    await checkAnalytics(page, [], ['walkthrough', 'enquiry']);
    assert.equal(
      await page.title(),
      'Client handover checklist for software agencies | ClientOps Tracker',
    );
    assert.equal(await page.locator('ol.questions li').count(), 5);
    assert.equal(
      await page.locator('meta[property="og:url"]').getAttribute('content'),
      'https://www.clientopsjournal.com/client-handover-checklist/',
    );
    assert.equal(
      await page.locator('meta[property="og:image"]').getAttribute('content'),
      'https://www.clientopsjournal.com/delivery-review.png',
    );
    assert(await page.locator('html').evaluate((el) => el.scrollWidth <= el.clientWidth));
    if (output)
      await page.screenshot({ path: join(output, `checklist-${width}.png`), fullPage: true });
    const pdf = await page.pdf({
      format: 'A4',
      preferCSSPageSize: true,
      ...(output ? { path: join(output, `checklist-${width}.pdf`) } : {}),
    });
    assert.equal(
      pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length,
      1,
      'one printed A4 page',
    );
    await page.close();
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await noJS.newPage();
  await staticPage.goto(url + '#enquiry');
  assert(await staticPage.getByRole('link', { name: 'Email Eden', exact: true }).isVisible());
  assert(await staticPage.getByRole('link', { name: 'Open in Gmail', exact: true }).isVisible());
  assert(
    await staticPage.getByRole('link', { name: 'open a review enquiry in Gmail' }).isVisible(),
  );
  assert(await staticPage.locator('#enquiry-address').isVisible());
  await noJS.close();
} finally {
  await browser.close();
  server.close();
}
console.log(
  `Passed on ${url}: static assets, navigation, desktop/light and mobile/dark, compose targets, keyboard, exact clipboard readback and manual fallback.`,
);
