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
    await expect(header.getByRole("button", { name: "Tech Solutions" })).toHaveCount(0);
    await industry.click();
    await expect(header.locator(".pg-specialist:visible a")).toHaveText(["Healthcare", "Agriculture", "Custom CRM", "Headless CRM"]);
    await header.getByRole("link", { name: "Headless CRM" }).click();
    await expect(page).toHaveURL(/solutions\/headless-crm$/);
    await expect(page.locator("main h1")).toContainText("One customer record");
    await page.locator("footer").getByRole("link", { name: "Playground Tech & AI" }).click();
    await expect(page.locator("main h1")).toHaveText("Playground Tech & AI");
  });
}
