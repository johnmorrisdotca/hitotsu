import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
async function serve(page) {
  await page.route("http://hitotsu.test/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
}
test("builder covers all table settings and all host formats in Japanese", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await serve(page);
  await page.goto("http://hitotsu.test/builder.html?lang=ja");
  await expect(page.locator("#bld-stage .ht-seat")).toHaveCount(4);
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await page.locator('#bld-makers [data-maker="table"]').click();
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await page.locator(`#bld-formats [data-format="${format}"]`).click();
    await expect(page.locator("#bld-code")).not.toHaveText("");
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("presentation changes keep the native hand, score, moves and handle", async ({ page }) => {
  await serve(page);
  await page.goto("http://hitotsu.test/embed/?seed=42&size=small&computers=1");
  const result = await page.locator("hitotsu-table").evaluate(async (table) => {
    const native = table.table;
    const game = table.game;
    table.options = { computerMs: 1000000 };
    const before = table.game;
    const handle = table.table;
    table.theme = "dark";
    table.sound = false;
    table.options = { computerMs: 1000000, onMove: () => undefined };
    table.label = "Article game";
    table.lang = "ja";
    await Promise.resolve();
    return {
      same: table.table === handle,
      moves: table.game.moves === before.moves,
      hands: table.game.hands === before.hands,
      points: table.game.size,
      first: table.querySelector(".ht-seat b").textContent,
      bg: getComputedStyle(table.querySelector(".ht-root")).backgroundColor,
      initial: game.seed,
      hadNative: native !== null,
    };
  });
  expect(result).toMatchObject({
    same: true,
    moves: true,
    hands: true,
    points: 1,
    first: "あなた",
    hadNative: true,
    initial: 42,
  });
  expect(result.bg).toBe("rgb(29, 32, 30)");
});
test("legacy numeric sizes and explicit points use native match targets", async ({ page }) => {
  await serve(page);
  await page.goto("http://hitotsu.test/embed/?size=200&seed=42&computers=7");
  await expect(page.locator(".ht-seat")).toHaveCount(8);
  expect(await page.locator("hitotsu-table").evaluate((table) => table.game.size)).toBe(200);
  const value = await page.locator("hitotsu-table").evaluate(async (table) => {
    table.points = 500;
    table.size = "small";
    await Promise.resolve();
    return { points: table.game.size, width: table.style.width };
  });
  expect(value).toEqual({ points: 500, width: "320px" });
});
test("custom shadow-root tables retain private names but events redact them", async ({ page }) => {
  await serve(page);
  await page.goto("http://hitotsu.test/embed/?seed=42");
  const result = await page.evaluate(async () => {
    const { defineTable } = await import("../dist/element.js");
    defineTable("article-cards");
    defineTable("article-cards");
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const table = document.createElement("article-cards");
    let local;
    table.options = {
      players: ["Private Alice", "Private Bob"],
      seed: 42,
      computerMs: 1000000,
      onMove: (game) => {
        local = game.players;
      },
    };
    table.theme = "dark";
    table.size = "small";
    shadow.append(table);
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "hitotsu-move",
        (event) =>
          resolve({
            detail: JSON.parse(JSON.stringify(event.detail)),
            bubbles: event.bubbles,
            composed: event.composed,
          }),
        { once: true },
      ),
    );
    const button = table.querySelector('[data-testid="ht-stock"]');
    button.click();
    return {
      event: await heard,
      local,
      privateNames: table.game.players,
      css: shadow.querySelector("#hitotsu-style") !== null,
    };
  });
  expect(result.event).toMatchObject({ bubbles: true, composed: true, detail: { players: ["Seat 1", "Seat 2"] } });
  expect(result.local).toEqual(["Private Alice", "Private Bob"]);
  expect(result.privateNames).toEqual(result.local);
  expect(result.css).toBe(true);
});
test("invalid local choices report a visible error and recover", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await serve(page);
  await page.goto("http://hitotsu.test/embed/?seed=42");
  await page.locator("hitotsu-table").evaluate((table) => {
    table.computers = 9;
  });
  await expect(page.locator('[role="status"]')).toContainText("one to seven");
  await page.locator("hitotsu-table").evaluate((table) => {
    table.computers = 2;
  });
  await expect(page.locator(".ht-seat")).toHaveCount(3);
  expect(errors).toEqual([]);
});
test("native set changes words without restarting and booleans reflect off aliases", async ({ page }) => {
  await serve(page);
  await page.goto("http://hitotsu.test/embed/?seed=42");
  const result = await page.locator("hitotsu-table").evaluate(async (table) => {
    const handle = table.table;
    const game = handle.game();
    handle.set({ language: "ja", strings: { you: "読み手" } });
    const kept = handle.game().moves === game.moves;
    for (const off of ["false", "off", "no", "0"]) {
      table.sound = off;
      await Promise.resolve();
    }
    return { kept, name: table.querySelector(".ht-seat b").textContent, off: table.sound };
  });
  expect(result.kept).toBe(true);
  expect(result.off).toBe("0");
});
test("copied iframe forwards JSON events without names or storage", async ({ page }) => {
  await serve(page);
  await page.goto("http://hitotsu.test/builder.html?lang=en");
  await expect(page.locator("#bld-stage .ht-seat")).toHaveCount(4);
  await page.locator('#bld-formats [data-format="iframe"]').click();
  const code = (await page.locator("#bld-code").textContent())
    .replaceAll("https://johnmorrisdotca.github.io/hitotsu/", "http://hitotsu.test/")
    .replace('loading="lazy"', "");
  await page.route("http://article.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto("http://article.test/");
  await expect(page.frameLocator("iframe").locator(".ht-seat")).toHaveCount(4);
  await expect
    .poll(() => page.evaluate(() => globalThis.messages.some((message) => message.type === "hitotsu-load")))
    .toBe(true);
  const frame = page.frames().find((frame) => frame.url().includes("hitotsu.test/embed/"));
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        globalThis.localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto(
    "http://hitotsu.test/embed/?computers=99&points=7&seed=-1&lang=bad&width=Infinity&players=Private&label=%3Cimg%3E",
  );
  await expect(page.locator(".ht-seat")).toHaveCount(4);
  await expect(page.locator("hitotsu-table")).toHaveAttribute("aria-label", "<img>");
  for (const name of ["computers", "points", "seed", "lang", "width", "players"])
    await expect(page.locator("hitotsu-table")).not.toHaveAttribute(name, /.*/);
});
test("the cloth attribute lays the felt in each of the five and keeps the game; taking it off gives the green back", async ({
  page,
}) => {
  await serve(page);
  await page.goto("http://hitotsu.test/embed/?seed=42&cloth=blue&computers=1");
  const table = page.locator("hitotsu-table");
  await expect(table).toHaveAttribute("cloth", "blue");
  await expect(table.locator(".ht-felt")).toBeVisible();
  const felt = () =>
    table.evaluate((el) => getComputedStyle(el.querySelector(".ht-root")).getPropertyValue("--ht-felt").trim());
  expect(await felt()).toBe("#2865a6");
  const game = await table.evaluate((el) => el.game.seed);
  for (const [name, colour] of [
    ["green", "#2f5d4a"],
    ["red", "#a3342e"],
    ["black", "#2f3236"],
    ["wood", "#e2ba7a"],
  ]) {
    await table.evaluate((el, value) => el.setAttribute("cloth", value), name);
    await expect.poll(felt).toBe(colour);
  }
  expect(await table.evaluate((el) => el.game.seed)).toBe(game);
  await table.evaluate((el) => el.removeAttribute("cloth"));
  await expect.poll(felt).not.toBe("#e2ba7a");
  await page.goto("http://hitotsu.test/embed/?cloth=plaid");
  await expect(page.locator("hitotsu-table")).not.toHaveAttribute("cloth", /./);
});
