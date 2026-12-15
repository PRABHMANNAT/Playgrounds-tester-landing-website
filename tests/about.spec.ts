import { expect, test } from "@playwright/test";

for (const width of [320, 390, 768, 1440]) {
  test("About photos, links and globe at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 860 });
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/about");
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText("We’re Playground.");
    await expect(main.getByRole("list", { name: "Inside Playground" }).getByRole("listitem")).toHaveCount(4);
    const sectionNames = await main.locator(":scope > section").evaluateAll(sections =>
      sections.map(section => document.getElementById(section.getAttribute("aria-labelledby") ?? "")?.textContent));
    expect(sectionNames).toEqual([
      "Inside Playground",
      "Why we built Playground",
      "Meet the founders.",
      "Engineers from around the globe.",
      "What are you working on?",
    ]);
    await main.getByRole("link", { name: "Our story" }).click();
    await expect(page.locator("#story-title")).toBeInViewport();
    await expect(main.getByRole("list", { name: /Australian universities/ }).getByRole("listitem")).toHaveCount(6);
    await expect(page.locator("#story img")).toHaveCount(2);
    await expect(main.locator("article a p strong")).toHaveText([
      "Find potential customers.",
      "what to build and what it costs",
    ]);
    await expect(page.locator("#founders article")).toHaveCount(3);
    await expect(page.locator("#founders").getByRole("link", { name: /Swasth AI.*IEEE/ }))
      .toHaveAttribute("href", "https://doi.org/10.1109/ACROSET66531.2025.11280738");
    for (const img of await main.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el: HTMLImageElement) => el.decode());
    }
    const tools = main.getByRole("list", { name: "Inside Playground" }).getByRole("heading", { level: 3 });
    await expect(tools).toHaveText(["Atlas", "Sherlock", "Meet", "Socrates"]);
    expect(await tools.evaluateAll(headings => headings.every(el =>
      el.clientHeight <= parseFloat(getComputedStyle(el).lineHeight) + 1))).toBe(true);
    await expect(main.getByRole("group", { name: "Globe controls" })).toHaveCount(0);
    const globe = main.locator("canvas");
    const frame = () => globe.evaluate((el: HTMLCanvasElement) => el.toDataURL("image/jpeg", 0.15));
    const start = main.getByRole("button", { name: "Start globe rotation" });
    await start.scrollIntoViewIfNeeded();
    await start.focus();
    await expect(start).toBeFocused();
    const still = await frame();
    await start.press("Enter");
    const pause = main.getByRole("button", { name: "Pause globe rotation" });
    await expect(pause).toBeVisible();
    await expect.poll(async () => (await frame()) !== still).toBe(true);
    await pause.press("Space");
    await expect(start).toBeVisible();
    await start.click();
    await expect(pause).toBeVisible();
    await pause.click();
    await expect(start).toBeVisible();
    for (const path of ["/become-a-tester", "/product", "/tech-solutions", "/contact"]) {
      await expect(main.locator('a[href="' + path + '"]')).toBeVisible();
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    expect(await main.locator("h1,h2,h3,p,a,button").evaluateAll(nodes =>
      nodes.filter(el => el.getBoundingClientRect().left < -1 || el.getBoundingClientRect().right > innerWidth + 1)
        .map(el => el.textContent))).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test("Keyboard users can follow the research link down to the globe", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  const main = page.getByRole("main");
  await expect(main.getByText("Australia’s top five universities", { exact: true })).toBeVisible();
  await expect(main.getByRole("link", { name: /top five universities/ })).toHaveCount(0);
  await main.getByRole("link", { name: "Our story" }).focus();
  for (const target of [
    main.getByRole("link", { name: /Swasth AI.*IEEE/ }),
    main.getByRole("link", { name: "Apply as an engineer" }),
    main.getByRole("button", { name: /globe rotation/ }),
  ]) {
    await page.keyboard.press("Tab");
    await expect(target).toBeFocused();
    // The rotated canvas button can lose a fraction of a pixel to rounding.
    await expect(target).toBeInViewport({ ratio: 0.999 });
  }
});

test("About cards tilt with a mouse and stay flat with reduced motion", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 860 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/about");
  const cards = page.getByRole("region", { name: "What are you working on?" });
  const research = cards.getByRole("link", { name: /Explore Playground/ });
  const studio = cards.getByRole("link", { name: /Plan a build/ });
  await expect(research).toHaveAttribute("href", "/product");
  await expect(studio).toHaveAttribute("href", "/tech-solutions");
  await research.hover({ position: { x: 80, y: 100 } });
  const tilted = () => research.evaluate(element => !new DOMMatrix(getComputedStyle(element).transform).isIdentity);
  await expect.poll(tilted).toBe(true);
  await page.mouse.move(10, 10);
  await expect.poll(tilted).toBe(false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await research.hover({ position: { x: 90, y: 110 } });
  expect(await tilted()).toBe(false);
  await research.focus();
  await expect(research).toBeFocused();
  await research.press("Enter");
  await expect(page).toHaveURL(/\/product$/);
});
