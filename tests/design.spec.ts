import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("expanding destination collection supports hover and navigation", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Preview Santorini", exact: true })
    .hover();
  await expect(
    page.getByRole("button", { name: "Preview Santorini", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page
    .locator(".showcase-destination")
    .nth(1)
    .getByRole("link", { name: "Santorini", exact: true })
    .click();
  await expect(page).toHaveURL(/\/destinations\/santorini$/);
  await expect(page.locator("main h1")).toHaveText("Santorini");
});

test("travel style collections are keyboard accessible and filter journeys", async ({
  page,
}) => {
  await page.goto("/");
  const tabs = page.getByRole("tablist", {
    name: "Discover your travel style",
  });
  await tabs.getByRole("tab", { name: /Culture & Connection/ }).click();
  await expect(
    page.getByRole("tabpanel", { name: /Culture & Connection/ }),
  ).toContainText("A new place. A different perspective.");
  await page.keyboard.press("ArrowDown");
  await expect(
    tabs.getByRole("tab", { name: /Beautifully Luxurious/ }),
  ).toHaveAttribute("aria-selected", "true");
  await page.getByRole("link", { name: "Explore This Collection" }).click();
  await expect(page).toHaveURL(
    /category=Luxury\+Escapes|category=Luxury%20Escapes/,
  );
  await expect(page.locator(".tour-card").first()).toContainText(
    "Luxury Escapes",
  );
});

test("traveler stories cycle and the sticky navigation returns to the top", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".site-header")).not.toHaveClass(/is-scrolled/);
  const author = page.locator(".traveler-story-stage figcaption strong");
  await expect(author).toHaveText("Emily & James");
  await page.getByRole("button", { name: "Next traveler story" }).click();
  await expect(author).toHaveText("Michael Anderson");
  await page.getByRole("button", { name: "Previous traveler story" }).click();
  await expect(author).toHaveText("Emily & James");
  await expect(page.locator(".site-header")).toHaveClass(/is-scrolled/);
  await page.getByRole("button", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await expect(page.locator(".site-header")).not.toHaveClass(/is-scrolled/);
});

test("enhanced homepage retains accessible light and dark treatments", async ({
  page,
}) => {
  for (const theme of ["light", "dark"]) {
    await page.goto("/");
    await page.evaluate(
      (value) => localStorage.setItem("traveluxe-theme", JSON.stringify(value)),
      theme,
    );
    await page.reload();
    await expect(page.locator("main h1")).toBeVisible();
    await page.waitForTimeout(1300);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(
      audit.violations.filter((v) =>
        ["serious", "critical"].includes(v.impact || ""),
      ),
    ).toEqual([]);
  }
});
