import { readFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { expect, test } from "@playwright/test";
import { pageLink, speak } from "./header.mjs";

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
for (const path of ["/", "/builder.html"]) {
  test(`the Docs link follows the selected language on ${path}`, async ({ page }) => {
    await page.route("/**", (route) => {
      const pathname = new URL(route.request().url()).pathname;
      const file = join(process.cwd(), "site", pathname === "/" ? "index.html" : pathname);
      return route.fulfill({
        body: readFileSync(file),
        contentType: types[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
      });
    });
    await page.goto(`${path}?lang=ja`);
    const docs = page.locator('header nav > [data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await speak(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await speak(page, "ja");
    await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  });
}
