import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("personal travel board reflects locally saved inspiration", async ({
  page,
}) => {
  await page.goto("/destinations");
  await page.getByRole("button", { name: "Add to wishlist" }).first().click();
  await page.goto("/");
  await expect(page.locator(".travel-board-section")).toContainText(
    "Wishlist / 1 saved",
  );
  await expect(page.locator(".board-thumbs")).toContainText("Destination");
  await page.locator(".board-thumbs a").first().click();
  await expect(page).toHaveURL(/\/destinations\//);
});

test("editorial moodboard navigates to a destination", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: "Cliffside blues. Bali, Indonesia" })
    .click();
  await expect(page).toHaveURL(/\/destinations\/bali$/);
  await expect(page.locator("main h1")).toHaveText("Bali");
});

test("planner progress ring advances as days become planned", async ({
  page,
}) => {
  await page.goto("/planner");
  await expect(page.locator(".planner-progress-ring strong")).toHaveText("33%");
  await page
    .getByLabel("Choose an activity for day 2")
    .selectOption("Discover local attractions");
  await page
    .getByRole("button", { name: "Add activity to day 2", exact: true })
    .click();
  await expect(page.locator(".planner-progress-ring strong")).toHaveText("67%");
});

test("budget presets calculate distinct sample totals", async ({ page }) => {
  await page.goto("/budget");
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$2,640",
  );
  await page.getByRole("button", { name: /Curious & light/ }).click();
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$1,420",
  );
  await expect(
    page.getByRole("button", { name: /Curious & light/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Deeply indulgent/ }).click();
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$5,500",
  );
  await page.getByRole("button", { name: "Reset Calculator" }).click();
  await expect(page.locator(".budget-total-summary strong")).toHaveText(
    "$2,640",
  );
});

test("route progress appears after scrolling", async ({ page }) => {
  await page.goto("/");
  const bar = page.locator(".route-progress > div");
  await expect(bar).toHaveCSS("transform", /matrix\(0/);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
  await expect
    .poll(() =>
      page.evaluate(() => {
        const value = getComputedStyle(
          document.querySelector(".route-progress > div")!,
        ).transform;
        return value.startsWith("matrix(")
          ? Number(value.match(/matrix\(([^,]+)/)?.[1])
          : 0;
      }),
    )
    .toBeGreaterThan(0.05);
});

test("personalized homepage and moodboard pass accessibility checks", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".travel-board-section")).toBeVisible();
  await page.waitForTimeout(1300);
  const audit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    audit.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact || ""),
    ),
  ).toEqual([]);
});

test("capture personalized homepage polish previews", async ({ page }) => {
  await page.goto("/destinations/bali");
  await page.goto("/");
  await page.locator(".travel-board-section").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: "artifacts/polish-board.png" });
  await page.locator(".moodboard-section").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: "artifacts/polish-moodboard.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".moodboard-grid").scrollIntoViewIfNeeded();
  await page.waitForTimeout(800);
  await page.screenshot({ path: "artifacts/polish-mobile-moodboard.png" });
});
