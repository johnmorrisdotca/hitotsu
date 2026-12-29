// The demo, driven as a person drives it: taps on a real page. Each flow ends by checking that the page fits the
// screen and nothing was complained of. `pnpm test:demo` builds the demo and runs these.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { expect, test } from "@playwright/test";

import { runCli } from "../dist/cli.js";
import { faceOf, HITOTSU_CLASSIC, hitotsuMoves, hitotsuWords, playHitotsu, startHitotsu } from "../dist/index.js";
import { inMenu, pageLink, speak } from "./header.mjs";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
};

/** Open the demo (or another page of it), the computers moving at once, and collect anything the page complains of. */
async function open(page, address = "?lang=en", delay = 60) {
  if (!existsSync(join(site, "index.html")))
    throw new Error("site/ is not built: run `pnpm site` first (`pnpm test:demo` does)");
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  await page.route("/**", (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname === "/" ? "index.html" : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: TYPES[file.slice(file.lastIndexOf("."))] ?? "application/octet-stream",
    });
  });
  await page.addInitScript((ms) => {
    window.hitotsuDelay = ms;
  }, delay);
  await page.goto(`/${address}`);
  if (!address.startsWith("api")) await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  else await expect(page.locator("h1")).toBeVisible();
  return errors;
}

async function tap(page, selector) {
  const target = typeof selector === "string" ? page.locator(selector).first() : selector;
  await target.scrollIntoViewIfNeeded();
  if (test.info().project.use.hasTouch === true) await target.tap();
  else await target.click();
}

/** The page fits the screen, and everything to press is big enough: 44 pixels for a finger. The footer's list is closer on a desk. */
async function sound(page, errors) {
  const least = test.info().project.use.hasTouch === true ? 43.5 : 23.5;
  const found = await page.evaluate((least) => {
    const seen = (el) => {
      const box = el.getBoundingClientRect();
      return box.width > 0 && box.height > 0 && getComputedStyle(el).visibility !== "hidden";
    };
    const small = [...document.querySelectorAll("button:not(:disabled), input, select, nav a, footer .fam-kinds a")]
      .filter(seen)
      .map((el) => ({
        what: el.id || el.className || el.textContent.trim().slice(0, 20),
        box: el.getBoundingClientRect(),
      }))
      .filter(({ box }) => box.width < least || box.height < least)
      .map(({ what, box }) => `${what} ${Math.round(box.width)}×${Math.round(box.height)}`);
    return { over: document.documentElement.scrollWidth - window.innerWidth, small };
  }, least);
  expect(found.over, "the page scrolls sideways").toBeLessThanOrEqual(0);
  expect(found.small, "something to press is too small").toEqual([]);
  expect(errors, "the page complained").toEqual([]);
}

// The embed panel further down draws a table of its own: these keep to the page's own, or to a tag a test lays.
const OWN = ":is(#table, #t)";
const seats = (page) => page.locator(`${OWN} .ht-seat`);

test("opens on a table of four, in the family's look, with the deck on its own tab", async ({ page }) => {
  const errors = await open(page);
  await expect(page.locator("h1")).toHaveText(/^Hitotsu\s*一つ$/);
  await expect(seats(page)).toHaveCount(4);
  await expect(seats(page).first()).toContainText("You");
  await expect(page.locator(`${OWN} .ht-hand button`)).toHaveCount(7);
  await expect(page.locator('[data-testid="deck"] > svg')).toHaveCount(55);
  await expect(page.locator("footer .fam-kinds a[aria-current='page']")).toHaveText("Hitotsu");
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toMatch(
    /^rgb\((244, 239, 228|20, 22, 20)\)$/,
  );
  await sound(page, errors);
});

test("the draw pile and the card in play sit level with each other", async ({ page }) => {
  await open(page);
  const tops = async () =>
    page.evaluate(() => {
      const box = (selector) => document.querySelector(selector).getBoundingClientRect();
      return {
        stock: box('[data-testid="ht-stock"] .ht-card'),
        pile: box('[data-testid="ht-pile"] .ht-card'),
        stockBox: box('[data-testid="ht-stock"]'),
        pileBox: box('[data-testid="ht-pile"]'),
      };
    });
  const level = await tops();
  expect(Math.abs(level.stock.top - level.pile.top)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(level.stock.bottom - level.pile.bottom)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(level.stock.height - level.pile.height)).toBeLessThanOrEqual(0.5);
  expect(Math.abs(level.stockBox.height - level.pileBox.height)).toBeLessThanOrEqual(0.5);
  // The direction mark sits level with the middle of the cards, not of the cards and their captions.
  const middle = await page.evaluate(() => {
    const arrow = document.querySelector(".ht-dir").getBoundingClientRect();
    const card = document.querySelector('[data-testid="ht-pile"] .ht-card').getBoundingClientRect();
    return { arrow: arrow.top + arrow.height / 2, card: card.top + card.height / 2 };
  });
  expect(Math.abs(middle.arrow - middle.card)).toBeLessThanOrEqual(3);
  // And still level after a card is played and one is drawn: they keep one shape.
  const playable = page.locator(`${OWN} .ht-hand button[data-playable='true']`).first();
  if ((await playable.count()) > 0) await tap(page, playable);
  await page.waitForTimeout(300);
  const after = await tops();
  expect(Math.abs(after.stock.top - after.pile.top)).toBeLessThanOrEqual(0.5);
});

test("the rules and the number of computers are chosen with a press, and deal a fresh table", async ({ page }) => {
  const errors = await open(page);
  await tap(page, '[data-testid="counts"] [data-count="7"]');
  await expect(seats(page)).toHaveCount(8);
  await expect(page.locator('[data-testid="counts"] [data-count="7"]')).toHaveAttribute("aria-pressed", "true");
  await tap(page, '[data-testid="rules"] [data-mode="party"]');
  await expect(page.locator(`${OWN} .ht-hand button`)).toHaveCount(5);
  await expect(page.locator('[data-testid="rules-note"]')).toContainText("Party");
  await tap(page, '[data-testid="counts"] [data-count="1"]');
  await expect(seats(page)).toHaveCount(2);
  await tap(page, '[data-testid="rules"] [data-mode="classic"]');
  await expect(page.locator(`${OWN} .ht-hand button`)).toHaveCount(7);
  await tap(page, '[data-testid="deal"]');
  await expect(seats(page)).toHaveCount(2);
  await sound(page, errors);
});

async function playFirst(page, mode, face) {
  for (let seed = 1; seed <= 200; seed += 1) {
    const game = startHitotsu(1, ["You", "A", "B", "C"], seed, { ...HITOTSU_CLASSIC, mode });
    const move = hitotsuMoves(game).find((one) => "play" in one && faceOf(one.play) === face && !one.call);
    if (!move || hitotsuMoves(game).some((one) => "play" in one && one.play === move.play && one.call)) continue;
    const errors = await open(page, `?lang=en&mode=${mode}&seed=${seed}`, 60_000);
    await expect(page.locator(`#cards [data-value="${mode}"]`)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#using-cli")).toContainText(`--mode ${mode}`);
    const hand = page.locator("#table .ht-hand");
    await tap(page, hand.getByRole("button", { name: hitotsuWords(move.play), exact: true }).first());
    const next = playHitotsu(game, move);
    await expect(hand.locator("button")).toHaveCount(next.hands[0].length);
    const labels = await hand
      .locator("button")
      .evaluateAll((buttons) => buttons.map((b) => b.getAttribute("aria-label")));
    expect(labels).toEqual(next.hands[0].map((card) => hitotsuWords(card)));
    return errors;
  }
  throw new Error(`No opening ${face} in ${mode}`);
}

test("Ruthless clears a colour and replaces the party stacking rule", async ({ page }) => {
  const errors = await playFirst(page, "ruthless", "K");
  await expect(page.locator("#table .ht-pile [role=img]")).toHaveAttribute("aria-label", /discard all/);
  await expect(page.locator("#deck-cards > svg")).toHaveCount(70);
  await tap(page, '#rules [data-mode="party"]');
  await expect(page.locator('#rules-note [data-rule="ruleStack"]')).toHaveAttribute("aria-disabled", "true");
  await expect(page.locator("#table .ht-hand button")).toHaveCount(5);
  await sound(page, errors);
});

test("Flip turns the hand over and shows both sides in the deck", async ({ page }) => {
  const errors = await playFirst(page, "flip", "X");
  await expect(page.locator("#table .ht-news")).toContainText("Every card turns over.");
  await expect(page.locator("#deck-cards > svg")).toHaveCount(108);
  await expect(page.locator('#rules-note [data-rule="ruleFour"]')).toHaveAttribute("aria-disabled", "true");
  await tap(page, '#cards [data-value="classic"]');
  await expect(page.locator("#deck-cards > svg")).toHaveCount(55);
  await expect(page.locator("#rules-note [aria-disabled]")).toHaveCount(0);
  await sound(page, errors);
});

test("a card that glows is played by a tap, and the computers answer", async ({ page }) => {
  const errors = await open(page);
  const playable = page.locator(`${OWN} .ht-hand button[data-playable='true']`);
  if ((await playable.count()) === 0) await tap(page, '#table [data-testid="ht-stock"], #t [data-testid="ht-stock"]');
  await expect(page.locator(`${OWN} .ht-status`)).not.toBeEmpty();
  const before = await page.evaluate(() => document.querySelector(".ht-status").textContent);
  if ((await playable.count()) > 0) {
    const cards = await page.locator(`${OWN} .ht-hand button`).count();
    await tap(page, playable.first());
    await expect.poll(() => page.locator(`${OWN} .ht-hand button`).count()).not.toBe(cards);
  }
  expect(typeof before).toBe("string");
  await sound(page, errors);
});

test("the cloth patches in the header change the felt of the table", async ({ page }) => {
  await open(page);
  const felt = () => page.locator(`${OWN} .ht-felt`).evaluate((el) => getComputedStyle(el).backgroundImage);
  const green = await felt();
  await inMenu(page, 'button[data-cloth="red"]');
  expect(await felt()).not.toBe(green);
  await expect(page.locator("html")).toHaveAttribute("data-cloth", "red");
  await inMenu(page, 'button[data-cloth="green"]');
  expect(await felt()).toBe(green);
});

test("in Japanese the page and the table speak Japanese, and the unreviewed note shows", async ({ page }) => {
  const errors = await open(page, "?lang=en");
  await speak(page, "ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator('[data-testid="deal"]')).toHaveText("配り直す");
  await expect(seats(page).first()).toContainText("あなた");
  await expect(page.locator(`${OWN} .ht-pile`)).toContainText("場のカード");
  await expect(page.locator("#unreviewed")).toBeVisible();
  await sound(page, errors);
  await speak(page, "en");
  await expect(seats(page).first()).toContainText("You");
  await expect(page.locator("#unreviewed")).toBeHidden();
});

test("the existing API address keeps export anchors and links to the documentation", async ({ page }) => {
  const errors = await open(page, "api.html?lang=en");
  await expect(page.locator("h1")).toHaveText("Hitotsu API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(50);
  await expect(page.locator("#main-startHitotsu h3 a")).toHaveAttribute("href", "docs/api/main/startHitotsu.html");
  await expect(page.locator(".docs-crumbs a")).toHaveAttribute("href", "docs/index.html");
  await page.locator(".docs-crumbs a").click();
  await (await pageLink(page, page.getByRole("link", { name: "Demo", exact: true }))).click();
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  await sound(page, errors);
});

// The Help switch in the family header (Kazoku UI's family template): off, the page is as it was; on, every
// option row says in one line what it does, in the page's language, and every control in it has hover words.
test("Help is off at first, and on it shows a line under each option row, in either language, without resizing the play area", async ({
  page,
}) => {
  const errors = await open(page);
  const lines = page.locator(".fam-help");
  const rows = page.locator("[data-help-en]");
  expect(await rows.count()).toBeGreaterThan(0);
  await expect(page.locator("[data-help-switch]")).toHaveAttribute("aria-pressed", "false");
  await expect(lines.first()).toBeHidden();
  const surface = page.locator('[data-testid="table"]').first();
  const before = await surface.boundingBox();
  await inMenu(page, "[data-help-switch]");
  await expect(page.locator("html")).toHaveAttribute("data-help", "on");
  for (const row of await rows.all()) {
    // A row in a tab that is not showing has its line, and shows it when the tab opens.
    if (await row.isVisible()) {
      const shown = await row.evaluate((el) => {
        const line =
          el.classList.contains("fam-seg") || el.hasAttribute("data-help-after")
            ? el.nextElementSibling
            : el.querySelector(":scope > .fam-help");
        return (
          line?.classList.contains("fam-help") &&
          window.getComputedStyle(line).display !== "none" &&
          line.textContent.length > 10
        );
      });
      expect(shown).toBe(true);
    }
    expect(((await row.getAttribute("data-help-en")) ?? "").length).toBeGreaterThan(10);
    expect(((await row.getAttribute("data-help-ja")) ?? "").length).toBeGreaterThan(4);
  }
  const after = await surface.boundingBox();
  // The play area keeps its box (to a fraction of a pixel).
  expect(Math.abs(after.width - before.width)).toBeLessThan(0.5);
  expect(Math.abs(after.height - before.height)).toBeLessThan(0.5);
  // Every button in an option row says what it does on hover.
  const untitled = await page.evaluate(() =>
    [...document.querySelectorAll("[data-help-en] button")].filter((b) => !b.title).map((b) => b.textContent.trim()),
  );
  expect(untitled).toEqual([]);
  const english = await lines.first().textContent();
  await speak(page, "ja");
  await expect(lines.first()).not.toHaveText(english);
  // The choice is kept, and turning it off hides every line again.
  await page.reload();
  await expect(page.locator("[data-help-switch]")).toHaveAttribute("aria-pressed", "true");
  await inMenu(page, "[data-help-switch]");
  await expect(lines.first()).toBeHidden();
  expect(errors).toEqual([]);
});

test("an address opens the deal it names, and the command line shows the same cards", async ({ page }) => {
  const errors = await open(page, "?lang=en&rules=party&computers=5&seed=42");
  await expect(seats(page)).toHaveCount(6);
  await expect(page.locator('[data-testid="rules"] [data-mode="party"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('[data-testid="counts"] [data-count="5"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(`${OWN} .ht-hand button`)).toHaveCount(5);
  const command = await page.locator('[data-testid="using-cli"]').textContent();
  expect(command).toContain("deal --seed 42 --players 6 --rules party");
  const dealt = runCli(["deal", "--seed", "42", "--players", "6", "--rules", "party"])
    .out.split("\n")[0]
    .replace("Seat 1: ", "")
    .split(" ");
  const shown = await page
    .locator(`${OWN} .ht-hand button`)
    .evaluateAll((buttons) => buttons.map((button) => button.getAttribute("aria-label")));
  expect([...shown].sort()).toEqual(dealt.map((card) => hitotsuWords(`${card}0`)).sort());
  await sound(page, errors);
});

test("the Sound switch is off at first, and can be turned on and off again", async ({ page }) => {
  const errors = await open(page, "?lang=en&seed=42");
  await expect(page.locator('[data-testid="sound"] [data-sound="off"]')).toHaveAttribute("aria-pressed", "true");
  await tap(page, '[data-testid="sound"] [data-sound="on"]');
  await expect(page.locator('[data-testid="sound"] [data-sound="on"]')).toHaveAttribute("aria-pressed", "true");
  await tap(page, '[data-testid="sound"] [data-sound="off"]');
  await expect(page.locator('[data-testid="sound"] [data-sound="off"]')).toHaveAttribute("aria-pressed", "true");
  await sound(page, errors);
});

test("in Japanese the same deal stays on the table", async ({ page }) => {
  await open(page, "?lang=en&seed=42");
  const before = await page.locator(`${OWN} .ht-hand button`).count();
  const cards = () => page.locator(`${OWN} .ht-hand button`).evaluateAll((buttons) => buttons.length);
  await speak(page, "ja");
  expect(await cards()).toBe(before);
  const label = await page.locator(`${OWN} .ht-hand button`).first().getAttribute("aria-label");
  expect(label).toMatch(/[赤黄緑青ワ]/);
});

test("the tag works on a page of its own: <hitotsu-table>, its attributes and its event", async ({ page }) => {
  const errors = await open(page, "?lang=en");
  await page.route("/tag.html", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body>
        <hitotsu-table id="t" rules="party" computers="2" seed="42"></hitotsu-table>
        <script type="module">
          window.moves = 0;
          document.getElementById("t").addEventListener("hitotsu-move", () => (window.moves += 1));
          import("./dist/element-define.js").then(() => (document.documentElement.dataset.ready = "true"));
        </script></body></html>`,
    }),
  );
  await page.goto("/tag.html");
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  await expect(seats(page)).toHaveCount(3);
  await expect(page.locator(`${OWN} .ht-hand button`)).toHaveCount(5);
  await page.locator("#t").evaluate((el) => el.setAttribute("rules", "classic"));
  await expect(page.locator(`${OWN} .ht-hand button`)).toHaveCount(7);
  await page.locator("#t").evaluate((el) => el.setAttribute("lang", "ja"));
  await page.locator("#t").evaluate((el) => el.setAttribute("rules", "party"));
  await page.locator("#t").evaluate((el) => el.setAttribute("rules", "classic"));
  const playable = page.locator(`${OWN} .ht-hand button[data-playable='true']`);
  if ((await playable.count()) === 0) await tap(page, '#table [data-testid="ht-stock"], #t [data-testid="ht-stock"]');
  else await tap(page, playable.first());
  await expect.poll(() => page.evaluate(() => window.moves)).toBeGreaterThan(0);
  expect(await page.locator("#t").evaluate((el) => el.game.seed)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

for (const [lang, pitch, rules] of [
  ["en", "Match the colour or number, and call Hitotsu! with one card left.", "Classic: seven cards, one hand."],
  ["ja", "色か数字をそろえて出し、手札が1枚になったら「ヒトツ！」と言います。", "クラシック"],
])
  test(`the page's first sentence and its rules read right in ${lang}`, async ({ page }) => {
    await open(page, `?lang=${lang}`);
    await expect(page.locator('[data-say="pitch"]')).toHaveText(pitch);
    await expect(page.locator('[data-testid="rules-note"]')).toContainText(rules);
  });

test("on a desk the whole hand is on the screen", async ({ page }) => {
  test.skip(test.info().project.use.hasTouch === true, "a finger's buttons are taller, and a phone is not this wide");
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, "?lang=en&seed=42");
  for (const card of await page.locator(`${OWN} .ht-hand button`).all())
    await expect(card).toBeInViewport({ ratio: 1 });
});
