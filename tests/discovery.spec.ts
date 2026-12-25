import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("atlas explores all destinations, filters regions, and opens a destination", async ({
  page,
}) => {
  await page.goto("/destinations?view=atlas");
  await expect(
    page.getByRole("button", { name: "Atlas view" }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".atlas-pin")).toHaveCount(24);
  await page
    .getByRole("combobox", { name: "Region", exact: true })
    .selectOption("Asia");
  await expect(page.locator(".atlas-pin")).toHaveCount(8);
  await page.getByRole("button", { name: "Locate Tokyo", exact: true }).focus();
  await page.keyboard.press("Enter");
  await expect(page.locator(".atlas-destination h3")).toHaveText("Tokyo");
  await page.getByRole("link", { name: "Discover Tokyo", exact: true }).click();
  await expect(page).toHaveURL(/\/destinations\/tokyo$/);
});

test("grid and list choices are independent and persist locally", async ({
  page,
}) => {
  await page.goto("/tours");
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page.locator(".marketplace-grid")).toHaveClass(/list-view/);
  await page.reload();
  await expect(page.getByRole("button", { name: "List view" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.goto("/hotels");
  await expect(page.getByRole("button", { name: "Grid view" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page.locator(".marketplace-grid")).toHaveClass(/list-view/);
});

test("quick look supports wishlists, dismissal, focus restoration, and detail navigation", async ({
  page,
}) => {
  await page.goto("/tours");
  const trigger = page.getByRole("button", {
    name: "Quick look: Bali: Island of the Gods",
    exact: true,
  });
  await trigger.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Bali: Island of the Gods");
  await dialog
    .getByRole("button", { name: "Add to wishlist", exact: true })
    .click();
  await expect(
    dialog.getByRole("button", { name: "Remove from wishlist" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await dialog.getByRole("link", { name: "Explore the Details" }).click();
  await expect(page).toHaveURL(/\/tours\/bali-island-of-the-gods$/);
  await expect(dialog).not.toBeVisible();
});

test("tour selection and inquiry form stay in sync", async ({ page }) => {
  await page.goto("/tours/bali-island-of-the-gods");
  const panel = page.locator(".booking-panel");
  const form = page.locator(".inquiry-form");
  await panel.getByLabel("Departure date", { exact: true }).fill("2028-07-10");
  await panel.getByLabel("Return date", { exact: true }).fill("2028-07-17");
  await panel.getByRole("button", { name: "More travelers" }).click();
  await expect(form.getByLabel("Departure date", { exact: true })).toHaveValue(
    "2028-07-10",
  );
  await expect(form.getByLabel("Return date", { exact: true })).toHaveValue(
    "2028-07-17",
  );
  await expect(form.locator(".quantity output")).toHaveText("3 guests");
  await expect(panel.locator(".booking-total strong")).toHaveText("$2,697");
});

test("coastal film respects reduced motion and can be explicitly played and paused", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(1500);
  await expect(page.locator(".cinematic-film")).toHaveCount(0);
  await page.getByRole("button", { name: "Play background film" }).click();
  await expect(
    page.getByRole("button", { name: "Pause background film" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Pause background film" }).click();
  await expect(page.locator(".cinematic-film")).toHaveJSProperty(
    "paused",
    true,
  );
});

test("mobile atlas offers direct selection and compact marketplace views fit", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/destinations?view=atlas");
  await page
    .getByRole("combobox", { name: "Atlas destination" })
    .selectOption("lisbon");
  await expect(page.locator(".atlas-destination h3")).toHaveText("Lisbon");
  await page.goto("/hotels");
  await page.getByRole("button", { name: "List view" }).click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
  await page
    .getByRole("button", {
      name: "Quick look: The Ubud Sanctuary",
      exact: true,
    })
    .click();
  await expect(page.getByRole("dialog")).toContainText("The Ubud Sanctuary");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
  ).toBeTruthy();
});

test("atlas and quick-look drawer have no serious accessibility violations", async ({
  page,
}) => {
  await page.goto("/destinations?view=atlas");
  await expect(page.locator(".destination-atlas")).toBeVisible();
  await page.waitForTimeout(800);
  const atlasAudit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    atlasAudit.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact || ""),
    ),
  ).toEqual([]);
  await page.goto("/hotels");
  await page
    .getByRole("button", {
      name: "Quick look: The Ubud Sanctuary",
      exact: true,
    })
    .click();
  await page.waitForTimeout(700);
  const drawerAudit = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(
    drawerAudit.violations.filter((v) =>
      ["serious", "critical"].includes(v.impact || ""),
    ),
  ).toEqual([]);
});

test("capture cinematic discovery previews", async ({ page }) => {
  await page.goto("/destinations?view=atlas");
  await page.locator(".destination-atlas").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.screenshot({ path: "artifacts/discovery-atlas.png" });
  await page.goto("/tours");
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(900);
  await page.screenshot({ path: "artifacts/discovery-tours.png" });
  await page.getByRole("button", { name: "List view" }).click();
  await page.locator(".marketplace-grid").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "artifacts/discovery-list.png" });
  await page
    .getByRole("button", {
      name: "Quick look: Bali: Island of the Gods",
      exact: true,
    })
    .click();
  await page.waitForTimeout(650);
  await page.screenshot({ path: "artifacts/discovery-quick-look.png" });
});
