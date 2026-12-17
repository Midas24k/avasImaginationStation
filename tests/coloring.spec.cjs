const { test, expect } = require("@playwright/test");

const url = "http://127.0.0.1:8000";
const storageKey = "avas-station-coloring-v1";

test("coloring, undo, reset, and palette survive reloads", async ({ page }) => {
  await page.goto(url);
  const sun = page.getByRole("button", { name: "Color the sun", exact: true });
  await page.getByRole("button", { name: "Sky blue", exact: true }).click();
  await sun.focus();
  await page.keyboard.press("Enter");
  await expect(sun).toHaveAttribute("fill", "#9cd3e8");
  await page.reload();
  await expect(sun).toHaveAttribute("fill", "#9cd3e8");
  await expect(
    page.getByRole("button", { name: "Sky blue", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Start fresh" }).click();
  await expect(sun).toHaveAttribute("fill", "#ffffff");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(sun).toHaveAttribute("fill", "#9cd3e8");
  await page.reload();
  await expect(sun).toHaveAttribute("fill", "#9cd3e8");
  await page.getByRole("button", { name: "Start fresh" }).click();
  await page.reload();
  await expect(sun).toHaveAttribute("fill", "#ffffff");
});

test("invalid saved data is ignored", async ({ page }) => {
  await page.goto(url);
  for (const value of ["invalid JSON", '{"fills":["bad"]}', "null"]) {
    await page.evaluate(
      ([key, data]) => localStorage.setItem(key, data),
      [storageKey, value],
    );
    await page.reload();
    await page
      .getByRole("button", { name: "Color the sun", exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: "Color the sun", exact: true }),
    ).toHaveAttribute("fill", "#ed82b0");
  }
});

test("blocked storage allows coloring and SVG download", async ({ page }) => {
  // Block storage before app.js runs to exercise both restore and save failures.
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.goto(url);
  const sun = page.getByRole("button", { name: "Color the sun", exact: true });
  await sun.click();
  await expect(sun).toHaveAttribute("fill", "#ed82b0");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save my art" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("avas-station-my-color-magic.svg");
});

test("dialog has a name and returns keyboard focus", async ({ page }) => {
  await page.goto(url);
  const trigger = page.getByRole("button", { name: "For the grown-ups" });
  await trigger.click();
  await expect(
    page.getByRole("dialog", { name: /Big imagination/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("mobile page fits its viewport", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(url);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
