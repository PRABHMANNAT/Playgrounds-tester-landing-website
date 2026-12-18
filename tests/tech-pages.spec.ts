import { test, expect } from "@playwright/test";
import { load } from "cheerio";

const tech = { headers: { Host: "tech.tryplayground.net" }, maxRedirects: 0 };

test("tech navigation, directory and all five services stay on the tech host", async ({ request }) => {
  const home = load(await (await request.get("/", tech)).text());
  expect(home(".pg-toplinks a").map((_, el) => home(el).attr("href")).get())
    .toEqual(["/projects", "/case-studies", "/services", "/about", "/contact"]);
  const footer = home(".pg-tech-footgrid a").map((_, el) => home(el).attr("href")).get();
  expect(footer).toEqual(expect.arrayContaining(["/how-we-work", "/faqs", "/services", "/contact", "/schedule-project"]));
  const index = load(await (await request.get("/services", tech)).text());
  const paths = index('main a[href^="/services/"]').map((_, el) => index(el).attr("href")).get();
  expect(new Set(paths).size).toBe(5);
  expect(index('main a[href^="/case-studies/"]')).toHaveLength(5);
  expect(home('#services a[href^="/services/"]').map((_, el) => home(el).attr("href")).get()).toEqual(paths);
  expect(home("#project form")).toHaveLength(1);
  expect(home("#questions details")).toHaveLength(9);
  for (const path of ["/services", ...paths, "/how-we-work", "/faqs", "/contact", "/schedule-project"]) {
    const response = await request.get(path, tech);
    expect(response.status(), path).toBe(200);
    const html = load(await response.text());
    expect(html('link[rel="canonical"]').attr("href")).toBe("https://tech.tryplayground.net" + path);
    expect(html("main h1")).toHaveLength(1);
    expect(html(".pg-techbar")).toHaveLength(1);
    if (path.startsWith("/services/")) {
      expect(html(".pg-toplinks [aria-current]").text()).toBe("Services");
      expect(html('main a[href^="/contact?topic=project"]').attr("href")).toBe("/contact?topic=project&service=" + path.split("/").pop());
      expect(html('main a[href^="/case-studies/"]')).toHaveLength(1);
      const scope = index(`main a[href="${path}"]`).closest("section").find("li").map((_, el) => index(el).text()).get();
      expect(scope).toHaveLength(3);
      expect(html("main ol li h2").map((_, el) => html(el).text()).get()).toEqual(scope);
      expect(html("main h2").text()).toContain("What we test before launch");
      expect(html("main h2").text()).toContain("What you take away");
    }
  }
  expect((await request.get("/schedule-project/tea-fields.webp", tech)).status()).toBe(200);
  expect((await request.get("/services/unknown", tech)).status()).toBe(404);
});

test("tech contact keeps project and privacy topics separate from main site enquiries", async ({ request }) => {
  const project = load(await (await request.get("/contact?service=retail", tech)).text());
  expect(project('main textarea').text()).toContain("Retail POS");
  expect(project('main option[selected]').val()).toBe("project");
  const privacy = load(await (await request.get("/contact?topic=privacy&service=retail", tech)).text());
  expect(privacy("main textarea").text()).toBe("");
  expect(privacy("main option[selected]").val()).toBe("privacy");
  const marketing = load(await (await request.get("/contact", { headers: { Host: "tryplayground.net" } })).text());
  expect(marketing("main option[selected]").val()).toBe("general");
  expect(marketing(".pg-techbar")).toHaveLength(0);
});

test("mobile visitors can explore a service, read FAQs and reach scheduling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/tech-solutions");
  await page.getByRole("link", { name: "View all services" }).click();
  await expect(page).toHaveURL(/\/services$/);
  await page.getByRole("link", { name: /Retail POS/ }).click();
  await expect(page).toHaveURL(/\/services\/retail$/);
  await expect(page.locator("main ol")).toContainText("Cin7");
  await expect(page.getByRole("link", { name: "Discuss this service" })).toHaveAttribute("href", "/contact?topic=project&service=retail");
  await page.getByRole("contentinfo").getByRole("link", { name: "FAQs" }).click();
  await page.locator("summary").filter({ hasText: "Who owns the code?" }).click();
  await expect(page.locator("details[open]")).toContainText("project agreement");
  await page.getByRole("main").getByRole("link", { name: "How we work" }).click();
  await expect(page.locator("main ol > li")).toHaveCount(4);
  await page.getByRole("main").getByRole("link", { name: "Request a call" }).click();
  await expect(page.getByRole("group", { name: "Choose a date" })).toBeVisible();
});

test("a service enquiry waits for confirmed delivery and can be retried", async ({ page }) => {
  let attempts = 0;
  await page.route("**/api/contact", async route => {
    const payload = route.request().postDataJSON();
    expect(payload.topic).toBe("project");
    expect(payload.message).toContain("inventory across stores");
    attempts++;
    await route.fulfill({ json: { accepted: attempts > 1 } });
  });
  await page.goto("/services/retail");
  await page.getByRole("link", { name: "Discuss this service" }).click();
  await expect(page.getByLabel("What is your message about?")).toHaveValue("project");
  const message = page.getByRole("textbox", { name: "Message", exact: true });
  if (await page.locator(".pg-techbar").count()) await expect(message).toHaveValue(/Retail POS/);
  await page.getByLabel("Your reply email").fill("team@example.com");
  await message.fill("We need help tracking inventory across stores.");
  const submit = page.getByRole("button", { name: "Send message" });
  await submit.click();
  await expect(page.getByRole("alert").filter({ hasText: "could not be confirmed" })).toBeVisible();
  await submit.click();
  await expect(page.getByRole("status").filter({ hasText: "delivered" })).toBeVisible();
});

test("service pages fit small phones, tablets and desktops", async ({ page }) => {
  for (const route of ["/services", "/services/retail", "/services/modernisation", "/services/websites", "/services/applications", "/services/integrations", "/how-we-work", "/faqs", "/contact"]) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 390, 768, 978, 1440]) {
      await page.setViewportSize({ width, height: 860 });
      const overflow = await page.locator("main").evaluate(main => Array.from(main.querySelectorAll("h1,h2,a,summary,input:not([type=hidden]),select,textarea,button"))
        .filter(el => el.getBoundingClientRect().right > innerWidth + 1 || el.scrollWidth > el.clientWidth + 2)
        .map(el => el.tagName + " " + el.textContent?.slice(0, 48)));
      expect(overflow, route + " at " + width).toEqual([]);
    }
  }
});
