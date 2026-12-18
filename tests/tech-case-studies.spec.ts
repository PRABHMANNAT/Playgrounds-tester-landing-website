import { expect, test } from "@playwright/test";
import { load } from "cheerio";

test("the tech host serves distinct website previews and illustrated case studies", async ({ request }) => {
  test.setTimeout(120_000);
  const options = { headers: { Host: "tech.tryplayground.net" }, maxRedirects: 0 };
  const response = await request.get("/case-studies", options);
  expect(response.status()).toBe(200);
  const index = load(await response.text());
  const paths = index("main article a[href^='/case-studies/']").map((_, a) => index(a).attr("href")).get();
  expect(new Set(paths).size).toBe(44);
  expect(index("main article img").map((_, img) => index(img).attr("src")).get()).toEqual(
    paths.map(path => "/tech-solutions/covers/" + path.split("/").pop() + ".webp"),
  );
  const flows = new Set<string>();
  for (const path of paths) {
    const study = await request.get(path, options);
    expect(study.status(), path).toBe(200);
    const html = load(await study.text());
    expect(html('link[rel="canonical"]').attr("href")).toBe(`https://tech.tryplayground.net${path}`);
    expect(html(".pg-toplinks [aria-current]").text()).toBe("Case studies");
    expect(html("article h1").text()).toBeTruthy();
    expect(html("article section")).toHaveLength(4);
    flows.add(html("article figure").text());
    expect(html("article figure").text()).toMatch(/\?Yes.+No/);
    expect(html("article small").text()).toContain("Illustrated");
    const slug = path.split("/").pop();
    expect(html("article img").first().attr("src")).toBe(`/tech-solutions/studies/${slug}.webp`);
    const cover = await request.head(`/tech-solutions/covers/${slug}.webp`, options);
    expect(cover.status(), slug).toBe(200);
    expect(cover.headers()["content-type"]).toContain("image/webp");
    expect((await request.head(`/tech-solutions/studies/${slug}-thumb.webp`, options)).status()).toBe(200);
    expect(html("article a[href='/case-studies']")).toHaveLength(1);
    expect((await request.get(html("article img").attr("src")!, options)).status()).toBe(200);
  }
  expect(flows.size).toBe(44);
  expect((await request.get("/case-studies/missing", options)).status()).toBe(404);
});

test("filter and read a study using the phone menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("banner").getByRole("link", { name: "Case studies" }).click();
  await expect(page.getByRole("heading", { name: "Software for Every Market, at Every Scale.", exact: true })).toBeVisible();
  const list = page.getByRole("region", { name: /Selected projects/ });
  await list.getByRole("button", { name: "CRM" }).click();
  await expect(list.getByRole("link")).toHaveCount(3);
  await list.getByRole("link", { name: /Twenty/ }).click();
  await expect(page).toHaveURL(/case-studies\/twenty$/);
  await expect(page.locator("article h1")).toContainText("spreadsheet");
  await page.getByRole("link", { name: /Next case study/ }).click();
  await expect(page.locator("article h1")).toContainText("delivery");
  await page.getByRole("link", { name: "All case studies" }).click();
  await list.getByRole("button", { name: "All", exact: true }).click();
  await expect(list.getByRole("link")).toHaveCount(8);
});

test("keyboard navigation reaches the filters and footer with a visible focus ring", async ({ page }) => {
  await page.goto("/case-studies");
  await page.getByRole("link", { name: /Explore our work/ }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("combobox", { name: "Filter by market" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("searchbox")).toBeFocused();
  await page.keyboard.press("Tab");
  const all = page.getByRole("button", { name: "All", exact: true });
  await expect(all).toBeFocused();
  await expect(all).toBeInViewport({ ratio: 1 });
  await expect(all).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Field service" })).toHaveAttribute("aria-pressed", "true");
  await page.locator("main article:visible a").last().focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Explore our capabilities/ })).toBeFocused();
  await page.keyboard.press("Tab");
  const home = page.locator("footer .pg-lockup");
  await expect(home).toBeFocused();
  await expect(home).toBeInViewport({ ratio: 1 });
  await expect(home).toHaveCSS("outline-style", "solid");
});

test("the tech project button stays aligned with the logo and adjacent to the menu", async ({ page }) => {
  for (const route of ["/case-studies", "/projects"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 360, 375, 390, 401, 600, 601, 760, 768, 978, 1000, 1001, 1024, 1161, 1240, 1241, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 });
      const bar = page.locator(".pg-navbar");
      const boxes = await bar.evaluate(el => Array.from(el.children)
        .filter(child => child.getClientRects().length)
        .map(child => {
          const { x, y, width, height } = child.getBoundingClientRect();
          return { x, right: x + width, center: y + height / 2 };
        }));
      const context = `${route} at ${width}px`;
      expect(boxes, context).toHaveLength(3);
      const [logo, middle, end] = boxes;
      expect(logo.right, context).toBeLessThanOrEqual(middle.x);
      expect(middle.right, context).toBeLessThanOrEqual(end.x);
      expect(end.right, context).toBeLessThan(width);
      expect(Math.abs(logo.center - middle.center), context).toBeLessThan(2);
      expect(Math.abs(logo.center - end.center), context).toBeLessThan(2);
      if (width <= 1000) expect(end.x - middle.right, context).toBeLessThanOrEqual(12);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), context).toBe(width);
    }
  }
});

test("market filters combine with search, survive refresh and clear together", async ({ page }) => {
  await page.goto("/case-studies");
  const market = page.getByRole("combobox", { name: "Filter by market" });
  await market.selectOption("startups");
  await page.getByRole("button", { name: "CRM", exact: true }).click();
  await page.getByRole("searchbox").fill("Twenty");
  await expect(page).toHaveURL(/market=startups&industry=crm&q=Twenty/);
  await page.reload();
  await expect(page.getByRole("searchbox")).toHaveValue("Twenty");
  await expect(page.locator("main article:visible")).toHaveCount(1);
  await expect(market).toHaveValue("startups");
  await market.selectOption("enterprise");
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/case-studies$/);
  await expect(page.locator("main article:visible")).toHaveCount(8);
});

test("clockwork follows the system motion preference without a playback button", async ({ page }) => {
  await page.goto("/case-studies");
  const wheel = page.locator("main header svg g[style]").first();
  await expect(wheel).toHaveCSS("animation-name", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("main > div > header :is(input, button)")).toHaveCount(0);
  await expect(wheel).not.toHaveCSS("animation-name", "none");
});
