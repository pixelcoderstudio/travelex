import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/destinations",
  "/destinations/bali",
  "/tours",
  "/tours/bali-island-of-the-gods",
  "/hotels",
  "/hotels/the-ubud-sanctuary",
  "/experiences",
  "/planner",
  "/budget",
  "/wishlist",
  "/guides",
  "/guides/the-art-of-slowing-down-in-bali",
  "/about",
  "/team",
  "/contact",
  "/testimonials",
  "/account",
  "/register",
  "/blog",
  "/flights",
  "/legal",
  "/credits",
  "/a-little-lost",
];

test("all routes render, have unique titles, and fit the viewport", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const titles = new Set<string>();
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    await expect(page).not.toHaveTitle(/Arena|Vite/);
    const title = await page.title();
    expect(titles.has(title), `Duplicate title at ${route}`).toBeFalsy();
    titles.add(title);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      `Horizontal overflow at ${route}`,
    ).toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test("destination filters and persistent wishlist work", async ({ page }) => {
  await page.goto("/destinations");
  await page
    .getByRole("searchbox", { name: "Search", exact: true })
    .fill("Bali");
  await expect(page.locator(".destination-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Add to wishlist" }).click();
  await page.goto("/wishlist");
  await expect(page.locator(".destination-card")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".destination-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Remove from wishlist" }).click();
  await expect(page.locator(".empty-state")).toBeVisible();
});

test("tour search, sorting, and hotel amenities filter local data", async ({
  page,
}) => {
  await page.goto("/tours");
  await page
    .getByRole("combobox", { name: "Destination", exact: true })
    .selectOption("Bali");
  await expect(page.locator(".tour-card")).toHaveCount(2);
  await page.getByLabel("Sort tours").selectOption("highest");
  await expect(page.locator(".tour-card").first()).toContainText("Bali Jungle");
  await page.goto("/hotels");
  await page
    .getByRole("combobox", { name: "Your essentials" })
    .selectOption("Spa");
  await expect(page.locator(".hotel-card")).not.toHaveCount(0);
  await page
    .getByRole("combobox", { name: "Destination", exact: true })
    .selectOption("Bali");
  await expect(page.locator(".empty-state")).toBeVisible();
});

test("planner adds, reorders, saves, and restores a daily itinerary", async ({
  page,
}) => {
  await page.goto("/planner");
  await page
    .getByLabel("Give your journey a name")
    .fill("A beautiful Bali week");
  await page
    .getByLabel("Choose an activity for day 1")
    .selectOption("A leisurely local lunch");
  await page
    .getByRole("button", { name: "Add activity to day 1", exact: true })
    .click();
  await expect(
    page.locator(".itinerary-day").first().locator(".itinerary-activity"),
  ).toHaveCount(2);
  await page
    .getByRole("button", { name: "Move A leisurely local lunch earlier" })
    .click();
  await expect(
    page.locator(".itinerary-day").first().locator(".activity-name").first(),
  ).toHaveValue("A leisurely local lunch");
  await page.getByRole("button", { name: "Save My Journey" }).click();
  await page.reload();
  await expect(page.getByLabel("Give your journey a name")).toHaveValue(
    "A beautiful Bali week",
  );
  await page.goto("/account");
  await page
    .getByRole("button", { name: "Explore as a Demo Traveler" })
    .click();
  await expect(page.locator(".profile-saved-trips")).toContainText(
    "A beautiful Bali week",
  );
});

test("budget calculator updates correct totals and resets", async ({
  page,
}) => {
  await page.goto("/budget");
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$2,640",
  );
  await page.getByLabel("Days away").fill("5");
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$1,900",
  );
  await page.getByRole("button", { name: "Reset Calculator" }).click();
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$2,640",
  );
});

test("gallery, itinerary accordion, and sample room selection work", async ({
  page,
}) => {
  await page.goto("/tours/bali-island-of-the-gods");
  await page
    .getByRole("button", { name: /Open Bali: Island of the Gods photo 1/ })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("dialog")).toContainText("2 / 3");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: /Day 01/ }).click();
  await expect(page.locator(".faq-item").first()).toContainText(
    "Arrive at your own pace",
  );
  await page.goto("/hotels/the-ubud-sanctuary");
  await page
    .getByRole("button", { name: "Select Room", exact: true })
    .first()
    .click();
  await expect(page.locator(".selected-room-name")).toHaveText(
    "Panorama Suite",
  );
  await page.getByLabel("Check-in", { exact: true }).fill("2028-06-10");
  await page.getByLabel("Check-out", { exact: true }).fill("2028-06-13");
  await page.getByRole("button", { name: "Preview Demo Stay" }).click();
  await expect(page.getByRole("dialog")).toContainText(
    "This is not a reservation",
  );
});

test("contact validates and completes without transmitting data", async ({
  page,
}) => {
  await page.goto("/contact");
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.method() === "POST") requests.push(request.url());
  });
  await page.getByLabel("Full name").fill("Sample Traveler");
  await page
    .getByRole("textbox", { name: /Email address/ })
    .fill("sample@example.com");
  await page
    .getByRole("combobox", { name: /Subject/ })
    .selectOption("General question");
  await page
    .getByLabel("Your message")
    .fill("This is a sample travel inquiry for the frontend demonstration.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Submit Demo Message" }).click();
  await expect(page.locator(".form-success")).toContainText(
    "No personal information was saved or sent",
  );
  expect(requests).toEqual([]);
});

test("FAQ search, guide pagination, and theme persistence work", async ({
  page,
}) => {
  await page.goto("/testimonials");
  await page
    .getByRole("searchbox", { name: "Search frequently asked questions" })
    .fill("hotel availability");
  await page
    .getByRole("button", { name: "Is hotel availability live?" })
    .click();
  await expect(page.locator(".faq-item.is-open")).toContainText(
    "fictional demonstration data",
  );
  await page.goto("/guides");
  await expect(page.locator(".blog-card")).toHaveCount(6);
  await page.getByRole("button", { name: "Page 2", exact: true }).click();
  await expect(page.locator(".blog-card").first()).toContainText(
    "Little Travelers",
  );
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("mobile routes fit and navigation works", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of routes) {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      `Mobile overflow at ${route}`,
    ).toBeTruthy();
  }
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .locator("#mobile-menu")
    .getByRole("link", { name: "Destinations", exact: true })
    .click();
  await expect(page).toHaveURL(/\/destinations$/);
});

test("key pages have no serious accessibility violations", async ({ page }) => {
  for (const route of ["/", "/budget", "/contact", "/planner", "/account"]) {
    await page.goto(route);
    await expect(page.locator("main h1")).toBeVisible();
    // Audit settled colors rather than the intentional entrance fade.
    await page.waitForTimeout(1100);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations.filter((v) =>
        ["serious", "critical"].includes(v.impact || ""),
      ),
      `Accessibility violations at ${route}`,
    ).toEqual([]);
  }
});

test("capture responsive design previews", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(3200);
  await page.screenshot({
    path: "artifacts/home-desktop.png",
    fullPage: false,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: "artifacts/home-mobile.png", fullPage: false });
  await page.setViewportSize({ width: 1440, height: 1000 });
  for (const [selector, name] of [
    [".popular-section", "enhanced-destinations"],
    [".travel-collections", "enhanced-collections"],
    [".traveler-stories", "enhanced-stories"],
    [".final-cta", "enhanced-closing"],
  ]) {
    await page.locator(selector).scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    await page.screenshot({ path: `artifacts/${name}.png`, fullPage: false });
  }
});

test("homepage search carries travel choices to local results", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("combobox", { name: "Destination", exact: true })
    .selectOption("Bali");
  await page.getByLabel("Departure date", { exact: true }).fill("2028-06-10");
  await page.getByLabel("Return date", { exact: true }).fill("2028-06-17");
  await page.getByLabel("Number of travelers").selectOption("3");
  await page.getByLabel("Travel category").selectOption("Beach Holidays");
  await page.getByRole("button", { name: "Find My Escape" }).click();
  await expect(page).toHaveURL(/destination=Bali.*travelers=3/);
  await expect(page.locator(".tour-card")).toHaveCount(1);
  await expect(page.locator(".tour-card")).toContainText(
    "Bali: Island of the Gods",
  );
});

test("experiences become editable itinerary activities", async ({ page }) => {
  await page.goto("/experiences");
  await page
    .getByRole("button", { name: "Discover Below the Blue", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("link", { name: "Add to My Journey" }).click();
  await expect(
    page.locator(".itinerary-day").first().locator(".activity-name"),
  ).toHaveValue("Below the Blue");
  await expect(page.getByLabel("Give your journey a name")).toHaveValue(
    "My Maldives escape",
  );
});

test("hotel comparison displays selected stays and supports removal", async ({
  page,
}) => {
  await page.goto("/hotels");
  await page
    .getByRole("checkbox", { name: "Compare The Ubud Sanctuary", exact: true })
    .check();
  await page
    .getByRole("checkbox", { name: "Compare Aegean Blue Retreat", exact: true })
    .check();
  await page.getByRole("button", { name: "Compare Chosen Stays" }).click();
  await expect(page.getByRole("dialog")).toContainText("The Ubud Sanctuary");
  await expect(page.getByRole("dialog")).toContainText("Aegean Blue Retreat");
  await page
    .getByRole("button", { name: "Remove The Ubud Sanctuary from comparison" })
    .click();
  await expect(page.locator(".comparison-table")).not.toContainText(
    "The Ubud Sanctuary",
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});

test("registration creates only a local demo display name", async ({
  page,
}) => {
  await page.goto("/register");
  await page.getByLabel("Your name", { exact: true }).fill("Sage Walker");
  await page.getByLabel("Sample email address").fill("sage.demo@example.com");
  await page.locator('input[name="password"]').fill("not-a-real-password");
  await page
    .locator('input[name="confirmPassword"]')
    .fill("not-a-real-password");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Preview Registration" }).click();
  await expect(page.locator("main h1")).toContainText("Hello, Sage");
  const storage = await page.evaluate(() => JSON.stringify(localStorage));
  expect(storage).toContain("Sage Walker");
  expect(storage).not.toContain("sage.demo@example.com");
  expect(storage).not.toContain("not-a-real-password");
});

test("small mobile tablet and laptop layouts preserve controls without external requests", async ({
  page,
}) => {
  const externalRequests: string[] = [];
  page.on("request", (request) => {
    if (
      !request.url().startsWith("http://localhost:5173") &&
      !request.url().startsWith("data:")
    )
      externalRequests.push(request.url());
  });
  for (const width of [320, 768, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/destinations",
      "/tours",
      "/hotels",
      "/planner",
      "/budget",
      "/account",
    ]) {
      await page.goto(route);
      await expect(page.locator("main h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
        `Overflow at ${width}px: ${route}`,
      ).toBeTruthy();
      if (route === "/")
        await expect(page.getByLabel("Travel category")).toBeVisible();
    }
  }
  expect(externalRequests).toEqual([]);
});
