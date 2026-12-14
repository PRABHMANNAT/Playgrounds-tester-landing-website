import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { load } from 'cheerio';

test('the tech hostname serves Software Solutions directly at its root', async ({ request }) => {
  const headers = { Host: 'tech.tryplayground.net' };
  const homepage = await request.get('/', { headers, maxRedirects: 0 });
  expect(homepage.status()).toBe(200);
  const html = await homepage.text();
  expect(html).toContain('<title>Enterprise Software Solutions | Playground</title>');
  expect(html).toContain('id="project-title"');
  const techSite = load(html);
  const techHeader = techSite('header.pg-header');
  expect(techHeader.find('nav, .pg-signin, .pg-navjoin, .pg-menu')).toHaveLength(0);
  expect(techHeader.find('.pg-navbar > a').attr('href')).toBe('/');
  expect(techHeader.find('.pg-navbar > button').attr('aria-label')).toBe('Discuss your project');
  expect(techSite('footer a[href="/privacy"]')).toHaveLength(1);
  expect(techSite('main, footer').text()).not.toMatch(/\bstartups?\b/i);

  const previousUrl = await request.get('/tech-solutions?source=legacy', { headers, maxRedirects: 0 });
  expect(previousUrl.status()).toBe(307);
  const target = new URL(previousUrl.headers().location, previousUrl.url());
  expect(target.pathname + target.search).toBe('/?source=legacy');

  const otherPage = await request.get('/schedule-project', { headers, maxRedirects: 0 });
  expect(otherPage.headers().location).toBe('https://tryplayground.net/schedule-project');
  const landingHomepage = await request.get('/', { maxRedirects: 0 });
  expect(landingHomepage.status()).toBe(200);
  const mainSite = load(await landingHomepage.text());
  expect(mainSite('title').text()).not.toBe('Enterprise Software Solutions | Playground');
  expect(mainSite('header.pg-header a.pg-signin')).toHaveLength(1);
  expect(mainSite('footer a[href="/startup-graveyard"]')).toHaveLength(1);
});

test('tech solutions leads with enterprise billing and retains broader engineering services', async ({ page }) => {
  await page.goto('/tech-solutions');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Custom software for complex operations');
  await page.getByRole('link', { name: 'Explore billing software' }).click();
  await expect(page).toHaveURL(/#billing$/);
  const billing = page.getByRole('region', { name: 'Supplier invoicing and billing' });
  await expect(billing.getByRole('heading', { level: 3 })).toHaveText([
    'Create and check invoices', 'Route approvals', 'Reconcile payments',
  ]);
  await expect(billing).toContainText('study, sponsor or cost centre');
  const services = page.getByRole('region', { name: 'What else we build' });
  await expect(services.getByRole('heading', { level: 3 })).toHaveText([
    'Portals and internal tools', 'Integrations and reporting', 'Modernise existing software', 'Workflow automation',
  ]);
  await expect(page.locator('main').getByRole('link', { name: 'Book a discovery call', exact: true })).toHaveAttribute('href', '/schedule-project');
  await page.getByRole('link', { name: 'Discuss your workflow' }).click();
  await expect(page).toHaveURL(/#project$/);
  await expect(page.locator('#project-title')).toHaveText('Talk through your project');
  await expect(page.getByLabel('Your reply email')).toBeVisible();
});

for (const width of [1440, 768, 390, 320]) {
  test(`tech solutions is accessible without horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/tech-solutions');
    await expect(page.locator('main h1')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test('project enquiry sends the project topic and reports delivery errors and success', async ({ page }) => {
  await page.goto('/tech-solutions');
  let attempts = 0;
  await page.route('**/api/contact', async route => {
    const payload = route.request().postDataJSON();
    expect(payload.topic).toBe('project');
    expect(payload.email).toBe('visitor@example.com');
    attempts++;
    await route.fulfill({ status: attempts === 1 ? 503 : 200, contentType: 'application/json', body: JSON.stringify(attempts === 1 ? { error: 'Please try again.' } : { accepted: true }) });
  });
  await expect(page.getByLabel('What is your message about?')).toHaveCount(0);
  await page.getByLabel('Your reply email').fill('visitor@example.com');
  await page.getByLabel('Describe your project').fill('We need to match supplier invoices to purchase orders and route them for approval.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('#project [role=alert]')).toContainText('Please try again.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('#project [role=status]')).toContainText('delivered');
});

for (const path of ['/tech-solutions', '/contact']) {
  test(`the ${path} project dialog provides all three contact options`, async ({ page }) => {
    await page.goto(path);
    const trigger = page.getByRole('banner').getByRole('button', { name: 'Discuss your project' });
    await trigger.click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    const whatsapp = dialog.getByRole('link', { name: /Chat with us on WhatsApp/ });
    await expect(whatsapp).toHaveAttribute('href', /^https:\/\/wa\.me\/61402355064\?text=/);
    await expect(whatsapp).toHaveAttribute('target', '_blank');
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();

    await trigger.click();
    await dialog.getByRole('link', { name: /Send us the details/ }).click();
    await expect(page).toHaveURL(path === '/contact' ? /\?topic=project#contact-form$/ : /#project$/);
    await expect(page.getByLabel('Your reply email')).toBeVisible();
    if (path === '/contact') await expect(page.getByLabel('What is your message about?')).toHaveValue('project');

    await trigger.click();
    await dialog.getByRole('link', { name: /Book a discovery call/ }).click();
    await expect(page).toHaveURL(/\/schedule-project$/);
    await expect(page.getByRole('group', { name: 'Choose a date' })).toBeVisible();
  });
}

test('the call form sends a local date and time and waits for confirmed delivery', async ({ page }) => {
  let attempts = 0;
  await page.route('**/api/contact', async route => {
    expect(route.request().postDataJSON()).toMatchObject({
      kind: 'call_request',
      email: 'visitor@example.com',
      name: 'Example Visitor',
      preferredAt: expect.stringMatching(/T.*Z$/),
      timeZone: expect.any(String),
    });
    attempts++;
    await route.fulfill({
      status: attempts === 1 ? 503 : 200,
      json: attempts === 1 ? { error: 'Please try again.' } : { accepted: true },
    });
  });
  await page.goto('/schedule-project');
  await page.getByLabel('Your name').fill('Example Visitor');
  await page.getByLabel('Your reply email').fill('visitor@example.com');
  await page.getByLabel('Preferred time (your local time)').fill('14:30');
  const requestCall = page.getByRole('button', { name: 'Request a call' });
  await requestCall.click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText('Choose a preferred date on the calendar.');
  const { dateLabel, nextMonth } = await page.evaluate(() => {
    const today = new Date();
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2);
    return {
      dateLabel: new Intl.DateTimeFormat('en-AU', { dateStyle: 'full' }).format(date),
      nextMonth: date.getMonth() !== today.getMonth(),
    };
  });
  const calendar = page.getByRole('group', { name: 'Choose a date' });
  if (nextMonth) await calendar.getByRole('button', { name: 'Next month' }).click();
  await calendar.getByRole('button', { name: dateLabel }).click();
  await requestCall.click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText('Please try again.');
  await expect(page.getByLabel('Preferred time (your local time)')).toHaveValue('14:30');
  await requestCall.click();
  await expect(page.getByRole('status')).toContainText('We’ll reply by email to confirm a time.');
});

test('the enterprise page keeps the focus on billing and software services', async ({ page }) => {
  await page.goto('/tech-solutions');
  await expect(page.locator('#service-previews, #website-showcase, main blockquote')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(/\bstartups?\b/i);
});
