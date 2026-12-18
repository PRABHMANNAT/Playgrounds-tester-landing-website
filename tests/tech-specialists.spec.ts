import { expect, test } from "@playwright/test";
import { load } from "cheerio";

const pages = [
  "/industries/healthcare", "/industries/agriculture", "/solutions/crm",
  "/solutions/headless-crm", "/solutions/headless-cms", "/playground-tech-and-ai",
];

test("the tech host serves every specialist page and the AI statement", async ({ request }) => {
  for (const path of pages) {
    const response = await request.get(path, { headers: { Host: "tech.tryplayground.net" }, maxRedirects: 0 });
    expect(response.status(), path).toBe(200);
    const html = load(await response.text());
    expect(html('link[rel="canonical"]').attr("href")).toBe("https://tech.tryplayground.net" + path);
    expect(html("main h1")).toHaveLength(1);
    expect(html('footer a[href="/playground-tech-and-ai"]')).toHaveLength(1);
    expect(html('main a[href="/contact"]').length).toBeGreaterThan(0);
  }
});

for (const width of [375, 1366]) {
  test("specialist menus support focus, dismissal and navigation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 730 });
    await page.goto("/case-studies");
    const header = page.getByRole("banner");
    if (width < 1241) await header.getByRole("button", { name: "Open menu" }).click();
    const industry = header.getByRole("button", { name: "Specialist Industries" });
    await industry.click();
    await page.keyboard.press("Tab");
    await expect(header.getByRole("link", { name: "Healthcare" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(industry).toBeFocused();
    await header.getByRole("button", { name: "Tech Solutions" }).click();
    await header.getByRole("link", { name: "Headless CMS" }).click();
    await expect(page).toHaveURL(/solutions\/headless-cms$/);
    await expect(page.locator("main h1")).toContainText("Publish once");
    await page.locator("footer").getByRole("link", { name: "Playground Tech & AI" }).click();
    await expect(page.locator("main h1")).toHaveText("Playground Tech & AI");
  });
}
