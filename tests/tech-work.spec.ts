import { expect, test } from "@playwright/test";
import { load } from "cheerio";

test("the tech hostname serves Work and links to it from the homepage", async ({ request }) => {
  const headers = { Host: "tech.tryplayground.net" };
  const home = await request.get("/", { headers, maxRedirects: 0 });
  expect(home.status()).toBe(200);
  const homeHtml = load(await home.text());
  expect(homeHtml("nav[aria-label='Tech navigation'] a").filter((_, link) => homeHtml(link).text() === "Work").attr("href")).toBe("/projects");

  const work = await request.get("/projects", { headers, maxRedirects: 0 });
  expect(work.status()).toBe(200);
  const workHtml = load(await work.text());
  expect(workHtml("nav[aria-label='Tech navigation'] [aria-current='page']").text()).toBe("Work");
  expect(workHtml("main article")).toHaveLength(44);
  expect(new Set(workHtml("main article a").map((_, a) => workHtml(a).attr("href")).get()).size).toBe(44);
  expect(workHtml(".project-category, .project-filter-label, .refresh-eyebrow")).toHaveLength(0);
  expect(workHtml("#international-projects, .case-studies-international, .project-scroll-shortcut")).toHaveLength(0);
  expect(workHtml("main").text()).not.toMatch(/Digital experiences\s*built worldwide/i);
  const hero = await request.get("/tech-solutions/webstell/work/optimized/v1/field-at-dusk-1080.avif", { headers, maxRedirects: 0 });
  expect(hero.status()).toBe(200);
  expect(hero.headers()["content-type"]).toContain("image/avif");
  expect(hero.headers()["cache-control"]).toContain("immutable");
});

test("Work filters and searches illustrated projects and restores a shared result on phones", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects");
  await expect(page.getByRole("heading", { name: /All projects/ })).toBeVisible();
  const heroImage = page.locator(".work-hero-image");
  await expect(heroImage).toHaveAttribute("fetchpriority", "high");
  await expect.poll(() => heroImage.evaluate((image: HTMLImageElement) => image.currentSrc)).toMatch(/field-at-dusk-mobile-\d+\.avif$/);
  await page.getByRole("button", { name: /Show more projects/ }).click();
  await expect(page.locator("main article:visible")).toHaveCount(16);
  await page.getByRole("button", { name: "Commerce" }).click();
  await expect(page).toHaveURL(/industry=commerce/);
  await page.getByRole("searchbox", { name: "Search projects" }).fill("Abacus");
  const cards = page.locator("main article:visible");
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("heading")).toHaveText("Abacus");
  const screen = cards.first().locator("img");
  await expect(screen).toHaveAttribute("loading", "lazy");
  await screen.scrollIntoViewIfNeeded();
  await expect.poll(() => screen.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  expect(await screen.evaluate((img: HTMLImageElement) => img.currentSrc)).toMatch(/studies\/abacus(-thumb)?\.webp$/);

  await page.reload();
  await expect(cards).toHaveCount(1);
  await page.getByRole("searchbox", { name: "Search projects" }).fill("unmatched-sequence");
  await expect(page.getByRole("heading", { name: "No matches for this search" })).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(cards).toHaveCount(8);
  await page.getByRole("searchbox", { name: "Search projects" }).fill("CRM");
  await expect(cards.getByRole("heading", { name: "Twenty" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("the same About URL uses the navigation and footer of its host", async ({ request }) => {
  const techHeaders = { Host: "tech.tryplayground.net" };
  const work = await request.get("/projects", { headers: techHeaders, maxRedirects: 0 });
  expect(work.status()).toBe(200);
  const workHtml = load(await work.text());
  const aboutHref = workHtml("nav[aria-label='Tech navigation'] a")
    .filter((_, link) => workHtml(link).text() === "About").attr("href");
  expect(aboutHref).toBe("/about");

  const techAbout = await request.get("/about", { headers: techHeaders, maxRedirects: 0 });
  const mainAbout = await request.get("/about", { headers: { Host: "tryplayground.net" }, maxRedirects: 0 });
  expect(techAbout.status()).toBe(200);
  expect(mainAbout.status()).toBe(200);

  const tech = load(await techAbout.text());
  const main = load(await mainAbout.text());
  expect(tech("main h1").text()).toBe(main("main h1").text());
  expect(tech("nav[aria-label='Tech navigation'] [aria-current='page']").attr("href")).toBe("/about");
  expect(tech("footer .pg-tech-footgrid h2").map((_, heading) => tech(heading).text()).get())
    .toEqual(["Explore", "Company", "Policies"]);
  expect(main("nav[aria-label='Main navigation'] [aria-current='page']").attr("href")).toBe("/about");
  expect(main("footer .pg-tech-footgrid")).toHaveLength(0);

  for (const asset of ["/about/hillside-wide.webp", "/founders/prabhmannat.jpeg"]) {
    expect((await request.get(asset, { headers: techHeaders, maxRedirects: 0 })).status()).toBe(200);
  }
});
