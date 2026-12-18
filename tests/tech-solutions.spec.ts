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
  expect(techHeader.find('.pg-signin, .pg-navjoin')).toHaveLength(0);
  expect(techHeader.find('.pg-toplinks a').map((_, link) => techSite(link).text()).get()).toEqual([
    'Work', 'Case studies', 'Services', 'About', 'Contact',
  ]);
  expect(techHeader.find('.pg-navbar > a').attr('href')).toBe('/');
  expect(techHeader.find('.pg-navbar > button').attr('aria-label')).toBe('Discuss your project');
  expect(techSite('main h1').text()).toBe('Complex software, made human.');
  if (process.env.CI) {
    expect(techSite('main').text()).not.toMatch(/ISO 9001|ISO 27001|143%|in-house in Brisbane/);
    expect(techSite('main img[alt*="AWS Select"]')).toHaveLength(0);
  }
  expect(techSite('[aria-labelledby="tech-title"]').next().attr('id')).toBe('services');
  expect(techSite('[aria-labelledby="security-title"] img[src="/tech-solutions/security-lock.jpg"]')).toHaveLength(1);
  expect(techSite('[aria-labelledby="solutions-title"] article')).toHaveLength(3);
  expect(techSite('#billing h2').text()).toBe('Supplier invoicing and billing');
  expect(techSite('main').text()).not.toMatch(/\bstartups?\b/i);
  expect(techSite('footer h2').map((_, heading) => techSite(heading).text()).get()).toEqual([
    'Explore', 'Company', 'Policies',
  ]);

  const policyLinks = techSite('footer h2').filter((_, heading) => techSite(heading).text() === 'Policies').siblings('a');
  expect(policyLinks.map((_, link) => techSite(link).text()).get()).toEqual([
    'Privacy Policy', 'Terms & Conditions', 'Cookies', 'Refunds', 'Accessibility', 'Cookie settings',
  ]);
  const policyUrls = new Set<string>();
  for (const link of policyLinks.toArray()) {
    const href = techSite(link).attr('href')!;
    policyUrls.add(href);
    const response = await request.get(href, { headers, maxRedirects: 0 });
    expect(response.status(), href).toBe(200);
    const policyPage = load(await response.text());
    expect(policyPage('main h1').text()).toBe(techSite(link).text());
    expect(policyPage('main nav[aria-label="Policies"] [aria-current="page"]').attr('href')).toBe(href);
  }
  expect(policyUrls.size).toBe(6);

  const previousUrl = await request.get('/tech-solutions?source=legacy', { headers, maxRedirects: 0 });
  expect(previousUrl.status()).toBe(307);
  const target = new URL(previousUrl.headers().location, previousUrl.url());
  expect(target.pathname + target.search).toBe('/?source=legacy');

  const otherPage = await request.get('/product', { headers, maxRedirects: 0 });
  expect(otherPage.headers().location).toBe('https://tryplayground.net/product');
  const landingHomepage = await request.get('/', { maxRedirects: 0 });
  expect(landingHomepage.status()).toBe(200);
  const mainSite = load(await landingHomepage.text());
  expect(mainSite('title').text()).not.toBe('Enterprise Software Solutions | Playground');
  expect(mainSite('header.pg-header a.pg-signin')).toHaveLength(1);
});

test('tech solutions helps visitors choose a starting point and reach the enquiry form', async ({ page }) => {
  await page.goto('/tech-solutions');
  await page.getByRole('link', { name: 'Explore billing software' }).click();
  await expect(page).toHaveURL(/#billing$/);
  const billing = page.getByRole('region', { name: 'Supplier invoicing and billing' });
  await expect(billing.getByRole('heading', { level: 3 })).toHaveText([
    'Create and check invoices', 'Route approvals', 'Reconcile payments',
  ]);
  await expect(billing).toContainText('study, sponsor or cost centre');
  await expect(page.getByRole('heading', { name: 'How we deliver complex projects' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Map the workflow' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What can we build for you?' })).toBeVisible();
  await expect(page.locator('#website-showcase + figure')).toContainText('Adhiraj Dogra');
  await expect(page.locator('[aria-labelledby="finder-title"] article p strong')).toHaveCount(3);
  await expect(page.locator('#project-title')).toHaveText('Talk through your project');
  await expect(page.locator('#services a[href^="/services/"]')).toHaveCount(5);
  await expect(page.locator('#services a[href="/services"]')).toHaveText('View all services');
  await expect(page.locator('#project form')).toHaveCount(1);
  await expect(page.locator('#questions details')).toHaveCount(9);
  await expect(page.locator('#questions a')).toHaveAttribute('href', '/faqs');
  await expect(page.locator('#project > a')).toHaveAttribute('href', '/contact');
  await expect(page.locator('main').getByRole('link', { name: 'Book a discovery call', exact: true })).toHaveAttribute('href', '/schedule-project');
  await page.getByRole('link', { name: 'Get in touch', exact: true }).click();
  await expect(page).toHaveURL(/\/contact\?topic=project$/);
  await expect(page.getByLabel('Your reply email')).toBeVisible();
  await expect(page.getByLabel('What is your message about?')).toHaveValue('project');
});

test('questions expand in place and the dedicated FAQ page remains available', async ({ page }) => {
  await page.goto('/tech-solutions');
  await page.getByRole('link', { name: 'Explore billing software' }).click();
  await expect(page).toHaveURL(/#billing$/);
  await page.locator('#questions summary').first().click();
  await expect(page.locator('#questions details[open]')).toContainText('A description of the workflow is enough');
  await page.locator('#questions a').click();
  await expect(page).toHaveURL(/\/faqs$/);
  await expect(page.locator('main details')).toHaveCount(9);
  await page.getByText('Do I need a technical brief?', { exact: true }).click();
  await expect(page.locator('details[open]')).toContainText('A description of the workflow is enough');
  await page.goBack();
  await expect(page).toHaveURL(/#billing$/);
  await expect(page.locator('#billing h2')).toHaveText('Supplier invoicing and billing');
});

for (const width of [1440, 768, 390, 320]) {
  test(`tech solutions is accessible without horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/tech-solutions');
    await expect(page.locator('main h1')).toHaveCount(1);
    for (const selector of ['#retail-systems', '#questions', '#project']) {
      await expect(page.locator(selector + ' > a')).toBeVisible();
    }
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
  await page.getByLabel('Your reply email').fill('visitor@example.com');
  await page.getByRole('textbox', { name: 'Describe your project', exact: true }).fill('We need to match supplier invoices to purchase orders and route them for approval.');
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
    await expect(page).toHaveURL(/\/contact\?topic=project#contact-form$/);
    await expect(page.getByLabel('Your reply email')).toBeVisible();
    await expect(page.getByLabel('What is your message about?')).toHaveValue('project');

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

test('homepage animations respect reduced motion without playback buttons', async ({ page }) => {
  await page.goto('/tech-solutions');
  const reel = page.getByRole('region', { name: 'Made By Playground Tech' });
  await reel.scrollIntoViewIfNeeded();
  const movie = reel.locator('video');
  await expect(movie).toHaveJSProperty('paused', true);
  const lock = page.locator('img[src="/tech-solutions/security-lock.jpg"]');
  await expect(lock).toHaveCSS('animation-name', 'none');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(page.getByRole('button', { name: /^(Pause|Play|Start globe rotation)/ })).toHaveCount(0);
  await expect(lock).not.toHaveCSS('animation-name', 'none');
  await reel.scrollIntoViewIfNeeded();
  await expect.poll(() => movie.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(movie).toHaveJSProperty('paused', true);
});

test('the saved service animation is not displayed on the page', async ({ page }) => {
  await page.goto('/tech-solutions');
  await expect(page.locator('#service-previews')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'See what we can build.' })).toHaveCount(0);
});

test('selected work switches between two sets of covers without autoplay in reduced motion', async ({ page }) => {
  await page.goto('/tech-solutions');
  const work = page.getByRole('region', { name: 'Selected work' });
  await expect(work.getByRole('link')).toHaveCount(4);
  await expect(work.getByRole('link', { name: 'View all work' })).toHaveAttribute('href', '/projects');
  await expect(work.locator('img[src^="/tech-solutions/selected/"]')).toHaveCount(6);
  await expect(work.getByRole('button', { name: /Pause selected work/ })).toHaveCount(0);
  await work.getByRole('button', { name: /Show Wonder Makers/ }).click();
  await expect(work.getByRole('link', { name: /Waka/ })).toHaveAttribute('href', '/case-studies/waka');
  await expect(work.getByRole('link', { name: /Nightjar/ })).toHaveCount(0);
  await work.getByRole('button', { name: /Show Jobbit/ }).click();
  await work.getByRole('link', { name: /Nightjar/ }).click();
  await expect(page).toHaveURL(/case-studies\/nightjar$/);
});

test('capabilities use a chalkboard hover and respect reduced motion', async ({ page }) => {
  await page.goto('/tech-solutions');
  const tile = page.getByRole('link', { name: 'Websites', exact: true });
  await tile.hover();
  await expect(tile).toHaveCSS('background-color', 'rgb(6, 6, 7)');
  await expect(tile).toHaveCSS('color', 'rgb(255, 253, 244)');
  await expect(tile).toHaveCSS('transform', 'none');

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  // Keep moving the pointer while the page hydrates and the media query changes.
  let x = 20;
  await expect.poll(async () => {
    x = x === 20 ? 30 : 20;
    await tile.hover({ position: { x, y: 15 } });
    return tile.evaluate(el => !new DOMMatrix(getComputedStyle(el).transform).isIdentity);
  }).toBe(true);
  await page.mouse.move(4, 4);
  await expect(tile).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
});
