// The page header and credits, the embed page and "Put it in your page", as a person meets them.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

import { frameHeight, WIDTHS } from "../demo/snippets.js";

const site = fileURLToPath(new URL("../site/", import.meta.url));

async function open(page, baseURL, address) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await page.route(`${baseURL}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    const path = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (existsSync(path)) await route.fulfill({ path });
    else await route.fulfill({ status: 404 });
  });
  await page.goto(`${baseURL}${address}`);
  return errors;
}

test("How to play explains the game in both languages, and the footer credits the drawings", async ({
  page,
  baseURL,
}) => {
  const facts = page.locator("#how .fam-facts dd");
  const errors = await open(page, baseURL, "/?lang=en#how");
  await expect(facts).toHaveText(Array(10).fill(/[a-z]/));
  await expect(page.locator("footer")).toContainText("Hitotsu draws its own deck");
  await page.goto(`${baseURL}/?lang=ja#how`);
  await page.reload();
  await expect(facts).toHaveText(Array(10).fill(/[ぁ-ん]/));
  await page.locator('[data-family-tabs] [role="tab"][href="#deck"]').click();
  await expect(page.locator("#deck-cards > svg").first()).toBeVisible();
  await page.locator('[data-family-tabs] [role="tab"][href="#play"]').click();
  await expect(page.locator("#table .ht-hand")).toBeVisible();
  expect(errors).toEqual([]);
});

test("the embed page draws the table its address names, in its language, with the credit line", async ({
  page,
  baseURL,
}) => {
  const errors = await open(page, baseURL, "/embed/?rules=party&mode=launcher&computers=5&cloth=wood&lang=ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator(".ht-seat")).toHaveCount(6);
  await expect(page.locator("hitotsu-table")).toHaveAttribute("mode", "launcher");
  await expect(page.locator("kazoku-page-credits")).toContainText("Hitotsu パッケージ");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

test("the credit line shows without scrolling in the frame the iframe code asks for", async ({ page, baseURL }) => {
  for (const [size, computers, lang] of [
    ["small", 7, "en"],
    ["medium", 3, "ja"],
    ["large", 1, "en"],
    ["large", 7, "ja"],
  ]) {
    await page.setViewportSize({ width: WIDTHS[size], height: frameHeight({ size, computers }) });
    await open(page, baseURL, `/embed/?computers=${computers}&size=${size}&lang=${lang}&seed=42`);
    await expect(page.locator(".ht-seat")).toHaveCount(computers + 1);
    await expect(page.locator("kazoku-page-credits")).toBeInViewport({ ratio: 1 });
  }
});

test("Put it in your page: the choices reach the code, the picture and the embed page", async ({ page, baseURL }) => {
  const errors = await open(page, baseURL, "/?lang=en#embed");
  const panel = page.getByTestId("embed-panel");
  await panel.scrollIntoViewIfNeeded();
  const code = panel.locator('[part="code"]');
  await expect(code).toContainText('computers="3"');
  await panel.locator('[data-choice="computers"] [data-value="7"]').click();
  await panel.locator('[data-choice="mode"] [data-value="all-wild"]').click();
  await expect(code).toContainText('computers="7"');
  await expect(code).toContainText('mode="all-wild"');
  await expect(panel.locator(".ht-seat")).toHaveCount(8);
  await panel.locator('[data-choice="size"] [data-value="small"]').click();
  await panel.getByRole("tab", { name: "iframe" }).click();
  await expect(code).toContainText('width="320"');
  await expect(code).toContainText(`height="${frameHeight({ size: "small", computers: 7 })}"`);
  await expect(code).toContainText("embed/?rules=classic&amp;mode=all-wild&amp;computers=7");
  await expect(panel.frameLocator("iframe").locator(".ht-seat")).toHaveCount(8);
  expect(errors).toEqual([]);
});
