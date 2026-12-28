import { existsSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const site = fileURLToPath(new URL("../site/", import.meta.url));
const views = [
  { name: "table", url: "/?lang=en&seed=42", ready: 'html[data-ready="true"]', screenshot: true },
  { name: "colour chooser", url: "/?lang=en&seed=42", ready: 'html[data-ready="true"]', chooseColour: true },
  { name: "the deck", url: "/?lang=en&seed=42#deck", ready: "#deck-cards" },
  { name: "the embed panel", url: "/?lang=en&seed=42#embed", ready: "#embed-panel .ht-root" },
  { name: "builder", url: "/builder.html?lang=en&seed=42", ready: "#bld-stage .ht-root", screenshot: true },
  { name: "embed", url: "/embed/?lang=en&seed=42&computers=3", ready: "hitotsu-table .ht-root", screenshot: true },
  { name: "API reference", url: "/api.html?lang=en", ready: "h1" },
  { name: "documentation", url: "/docs/index.html", ready: "main h1" },
];

test.use({ colorScheme: "light", deviceScaleFactor: 1 });

test.beforeEach(async ({ page, baseURL }) => {
  await page.route(`${baseURL}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    const path = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (existsSync(path)) await route.fulfill({ path });
    else await route.fulfill({ status: 404 });
  });
});

for (const view of views) {
  test(`${view.name} passes axe`, async ({ page }) => {
    await page.goto(view.url);
    await expect(page.locator(view.ready)).toBeVisible();
    if (view.chooseColour) {
      const table = page.locator("#table");
      await table.getByRole("button", { name: "wild draw four" }).click();
      await expect(table.getByRole("button", { name: "yellow" })).toBeVisible();
    }
    await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
    const { violations } = await new AxeBuilder({ page }).analyze();
    const failures = [];
    for (const { id, nodes } of violations) {
      for (const { target, failureSummary } of nodes) {
        // The text inside the SVG depicts card faces and the deck logo. The buttons have localized names for the cards and the draw action.
        if (id === "label-content-name-mismatch" && target.length === 1) {
          // A card inside the embed panel's preview comes as a path through its shadow root.
          const artwork = await page
            .locator([target[0]].flat().join(" "))
            .evaluateAll((elements) =>
              elements.map(
                (element) =>
                  element.matches("button.ht-stock, .ht-hand button") &&
                  element.querySelector('svg[aria-hidden="true"]') !== null,
              ),
            );
          if (artwork.length > 0 && artwork.every(Boolean)) continue;
        }
        failures.push({ id, target, failureSummary });
      }
    }
    expect(failures).toEqual([]);
  });

  if (view.screenshot) {
    test(`${view.name} matches its screenshot`, async ({ page }, { project }) => {
      test.skip(
        project.name !== "chromium-desk" || process.platform !== "linux" || process.arch !== "x64",
        "Linux x64 Chromium desktop baseline",
      );
      await page.goto(view.url);
      await expect(page.locator(view.ready)).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`${view.name}.png`, { animations: "disabled" });
    });
  }
}
