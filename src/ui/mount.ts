import { HITOTSU_COLOUR_LOOK, hitotsuCardShapes } from "../card.ts";
import { hitotsuComputer, hitotsuComputerJump } from "../computer.ts";
import { HITOTSU_CLASSIC, HITOTSU_ONE_HAND } from "../constants.ts";
import { colourWords, faceOf, hitotsuOtherSide, hitotsuWords } from "../deck.ts";
import { freshSeed } from "../random.ts";
import { hitotsuWinners, playHitotsu, startHitotsu } from "../rules.ts";
import { callMatters, cardOfMove, movesFor, playableFor, waysFor } from "../seat.ts";
import type { HitotsuCard, HitotsuColour, HitotsuGame, HitotsuMove, HitotsuOptions } from "../types.ts";
import { type CardSounds, createCardSounds } from "./cardSounds.ts";
import { type Cloth, clothVars, isCloth } from "./cloth.ts";
import { h, refill } from "./dom.ts";
import { type HitotsuLanguage, type HitotsuStrings, hitotsuLanguageOf, hitotsuStrings } from "./strings.ts";
import { injectStyle } from "./style.ts";

/** Native table settings, including private player names and callbacks.
 * @example
 * ```ts
 * import type { HitotsuTableOptions } from "@johnmorrisdotca/hitotsu";
 * const options: HitotsuTableOptions = { seed: 42, size: 200 };
 * console.log(options.size);
 * ```
 */
export type HitotsuTableOptions = {
  /** Everybody at the table, seat 0 first: seat 0 is the person at this screen, the rest computers. Two to eight; four by default. */
  players?: readonly string[];
  /** Number of computer seats when names are omitted, 1–7; three by default. */
  computers?: number;
  /** The house rules: `HITOTSU_CLASSIC` (the default), `HITOTSU_PARTY`, or any mix. */
  rules?: HitotsuOptions;
  /** What wins: 200 or 500 points, or 1 for a single hand (the default). */
  size?: number;
  /** The seed the deals are shuffled from; a fresh one if not given. */
  seed?: number;
  /** The language of the table's words, `"en"`, `"ja"` or `"fr"`. The page's own (`lang` on the element or an ancestor, or on the document) unless said. */
  language?: HitotsuLanguage;
  /** Words to use instead of the built-in ones, over whichever language is in use. */
  strings?: Partial<HitotsuStrings>;
  /** How long a computer thinks before it plays, in milliseconds. Long enough to jump in, where the table plays jump-in. */
  computerMs?: number;
  /** The cloth the felt is laid in: "green", "blue", "red", "black" or "wood", the family's five. `theme` is laid over it. */
  cloth?: Cloth;
  /** CSS variables for the table, such as `{ "--ht-felt": "#234" }`. */
  theme?: Record<`--ht-${string}`, string>;
  /** Card sounds: `true` for the package's own (cards dealt, played, shuffled; Kenney's Casino Audio, CC0), or a `createCardSounds()` of your own. Off unless asked; nothing is fetched until the first sound. */
  sound?: boolean | CardSounds;
  /** Called after every move, with the game it made. */
  onMove?: (game: HitotsuGame) => void;
};

/** Native game access, redealing and presentation updates.
 * @example
 * ```ts
 * import type { HitotsuHandle } from "@johnmorrisdotca/hitotsu";
 * const update = (table: HitotsuHandle) => table.set({ language: "ja" });
 * console.log(typeof update);
 * ```
 */
export type HitotsuHandle = {
  /** The game as it stands. */
  game(): HitotsuGame;
  /** Deal again, with any options changed. */
  restart(options?: Omit<HitotsuTableOptions, "language" | "strings" | "cloth" | "theme" | "sound" | "onMove">): void;
  /** Update words, palette, sound and callback while preserving the current game. */
  set(options: Pick<HitotsuTableOptions, "language" | "strings" | "cloth" | "theme" | "sound" | "onMove">): void;
  destroy(): void;
};

const SVG = "http://www.w3.org/2000/svg";

/** One card as an element: the design's shapes (`card.ts`) drawn into an SVG. */
export function cardElement(card: HitotsuCard | null, called?: HitotsuColour): HTMLElement {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 100 140");
  svg.setAttribute("aria-hidden", "true");
  for (const shape of hitotsuCardShapes(card, called)) {
    const el = document.createElementNS(SVG, shape.kind);
    for (const [name, value] of Object.entries(shape)) {
      if (value === undefined || name === "kind" || name === "text") continue;
      el.setAttribute(
        name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`),
        String(value),
      );
    }
    if (shape.kind === "text") {
      el.setAttribute("text-anchor", "middle");
      el.textContent = shape.text;
    }
    svg.append(el);
  }
  const box = h("span", { class: "ht-card" });
  box.append(svg);
  return box;
}

function newsLine(game: HitotsuGame, t: HitotsuStrings, name: (seat: number) => string): string {
  return game.news
    .map((item) => {
      switch (item.kind) {
        case "flipped":
          return t.news.flipped;
        case "eliminated":
          return t.news.eliminated?.(name(item.seat));
        case "caught":
          return t.news.caught(name(item.seat));
        case "took":
          return t.news.took(name(item.seat), item.count);
        case "challenge":
          return t.news.challenge(name(item.seat), name(item.by), item.guilty, game.options.mode === "flip");
        case "swap":
          return t.news.swap(name(item.seat), name(item.with));
        case "rotate":
          return t.news.rotate;
        case "jump":
          return t.news.jump(name(item.seat));
        case "skipped":
          return t.news.skipped(name(item.seat), item.seat === 0);
        case "reversed":
          return t.news.reversed;
        case "drew":
          return t.news.drew(name(item.seat), item.count);
      }
      return "";
    })
    .join(" ");
}

/**
 * Put a table of Hitotsu into an element: the person at this screen in seat
 * 0, computers in the rest. Tap a card that glows to play it (a wild asks for
 * a colour, a seven under sevens-and-zeros for a hand to swap with), tap the
 * stock to draw, and call Hitotsu! before the second-last card goes down.
 * @param target - The host element, including a host in a shadow root.
 * @param options - Game settings, private names and presentation choices.
 * @returns The live table; destroy it when the host is removed.
 * @example
 * ```ts
 * import { mountHitotsu } from "@johnmorrisdotca/hitotsu";
 * const show = (host: HTMLElement) => mountHitotsu(host, { seed: 42 });
 * console.log(typeof show);
 * ```
 */
export function mountHitotsu(target: HTMLElement, options: HitotsuTableOptions = {}): HitotsuHandle {
  let current = options;
  const doc = target.ownerDocument;
  injectStyle(doc, target.getRootNode());
  let language =
    current.language ?? hitotsuLanguageOf(target.closest("[lang]")?.getAttribute("lang") ?? doc.documentElement.lang);
  let t: Required<HitotsuStrings> = { ...hitotsuStrings(language), ...current.strings };
  const root = h("div", { class: "ht-root" });
  const wear = (cloth: string | undefined, theme: Record<string, string>) => {
    for (const name of Object.keys(clothVars("green"))) root.style.removeProperty(name);
    for (const [name, value] of Object.entries<string>({ ...clothVars(cloth), ...theme }))
      root.style.setProperty(name, value);
    if (isCloth(cloth)) root.dataset.cloth = cloth;
    else delete root.dataset.cloth;
  };
  wear(current.cloth, current.theme ?? {});
  target.append(root);

  let ownSounds = current.sound === true ? createCardSounds() : null;
  let sounds: CardSounds | null = ownSounds ?? (typeof current.sound === "object" ? current.sound : null);
  let settings = {
    players: current.players,
    computers: current.computers,
    rules: current.rules,
    size: current.size,
    seed: current.seed,
    computerMs: current.computerMs,
  };
  let game: HitotsuGame;
  let chosen: HitotsuCard | null = null;
  let calling = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const deal = () => {
    if (
      settings.players === undefined &&
      (!Number.isInteger(settings.computers ?? 3) || (settings.computers ?? 3) < 1 || (settings.computers ?? 3) > 7)
    )
      throw new RangeError("Choose one to seven computers.");
    const players = settings.players ?? [
      t.you,
      ...Array.from({ length: settings.computers ?? 3 }, (_, at) => t.computer(at + 1)),
    ];
    const started = startHitotsu(
      settings.size ?? HITOTSU_ONE_HAND,
      players,
      settings.seed ?? freshSeed(),
      settings.rules ?? HITOTSU_CLASSIC,
      players.map((_, seat) => seat !== 0),
    );
    if (started === null) throw new Error("Hitotsu is played by two to eight, to 1, 200 or 500.");
    game = started;
    chosen = null;
    calling = false;
  };
  const name = (seat: number) => game.players[seat] ?? `${seat + 1}`;

  /** The sound a move makes: a card laid down, or cards drawn. */
  const sayMove = (move: HitotsuMove, before: HitotsuGame) => {
    if ("play" in move || "jump" in move) sounds?.play(faceOf(cardOfMove(move)) === "X" ? "flip" : "play");
    else if ("draw" in move) sounds?.play("deal");
    else if ("take" in move) sounds?.play("deal", { count: before.pending });
  };

  const play = (move: HitotsuMove) => {
    const next = playHitotsu(game, move);
    if (next === null) return;
    sayMove(move, game);
    game = next;
    chosen = null;
    calling = false;
    current.onMove?.(game);
    render();
  };

  /** The computers' turn: after a pause (the person's chance to jump in), a computer jumps in or the one to play moves. */
  const schedule = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    if (game.phase === "over" || game.toPlay === null || !game.computers[game.toPlay]) return;
    const at = game.moves.length;
    timer = setTimeout(() => {
      if (game.moves.length !== at) return;
      play(hitotsuComputerJump(game) ?? hitotsuComputer(game));
    }, settings.computerMs ?? 900);
  };

  const press = (label: string, move: HitotsuMove | null, extra: Record<string, string | boolean> = {}) =>
    h(
      "button",
      { type: "button", disabled: move === null, onclick: () => move !== null && play(move), ...extra },
      label,
    );

  function actions(): HTMLElement {
    const bar = h("div", { class: "ht-actions" });
    if (game.phase === "over") {
      bar.append(
        h(
          "button",
          {
            type: "button",
            "data-strong": true,
            onclick: () => {
              deal();
              sounds?.play("shuffle");
              sounds?.play("deal", { count: game.hands[0]?.length ?? 1, delay: 700 });
              render();
            },
          },
          t.again,
        ),
      );
      return bar;
    }
    const mine = movesFor(game, 0);
    if (chosen !== null) {
      const ways = waysFor(game, 0, chosen, calling);
      for (const way of ways) {
        if (way.colour !== undefined)
          bar.append(
            press(t.colour[way.colour] ?? colourWords(way.colour, language), way, {
              "data-colour": way.colour,
              style: `background:${HITOTSU_COLOUR_LOOK[way.colour].fill}`,
            }),
          );
        else if (way.swap !== undefined) bar.append(press(t.swapWith(name(way.swap)), way));
      }
      return bar;
    }
    if (callMatters(game, 0))
      bar.append(
        h(
          "button",
          {
            type: "button",
            "data-on": calling,
            "aria-pressed": String(calling),
            onclick: () => {
              calling = !calling;
              render();
            },
          },
          calling ? t.called : t.call,
        ),
      );
    const find = (key: "take" | "challenge" | "pass") => mine.find((move) => key in move) ?? null;
    if (find("challenge") !== null) bar.append(press(t.challenge, find("challenge"), { "data-strong": true }));
    const take = find("take");
    if (take !== null) bar.append(press(game.pendingFace === "C" ? t.takeColour : t.take(game.pending), take));
    if (find("pass") !== null) bar.append(press(t.keep, find("pass")));
    return bar;
  }

  function tapCard(card: HitotsuCard) {
    const ways = waysFor(game, 0, card, calling);
    if (ways.length === 1) play(ways[0]!);
    else if (ways.length > 1) {
      chosen = chosen === card ? null : card;
      render();
    }
  }

  function render() {
    const over = game.phase === "over";
    const winners = over ? hitotsuWinners(game) : [];
    const top = game.discard[game.discard.length - 1] ?? null;
    const drawMove = over ? null : (movesFor(game, 0).find((move) => "draw" in move) ?? null);
    const playable = over ? [] : playableFor(game, 0);
    const challenge = game.options.mode === "flip" ? t.challengeDraw : t.challengeOpen;
    const drew = game.options.mode === "ruthless" ? t.mustPlay : t.drew;
    const colour = t.colour[game.colour] ?? colourWords(game.colour, language);
    const status = over
      ? t.won(winners.map(name).join(" & "))
      : game.toPlay === null
        ? ""
        : game.challenge !== null
          ? challenge(name(game.toPlay), name(game.challenge.by))
          : game.pending > 0
            ? t.facing(name(game.toPlay), game.pending)
            : game.drawn !== null
              ? drew(name(game.toPlay))
              : game.toPlay === 0
                ? `${t.yourTurn}${language === "ja" ? "。" : ". "}${t.follow(colour)}`
                : t.toPlay(name(game.toPlay));

    const stockCount = t.stock(game.stock.length);
    const stock = h(
      "button",
      {
        type: "button",
        class: "ht-stock",
        "data-testid": "ht-stock",
        disabled: drawMove === null,
        "aria-label": `${stockCount} · ${t.draw}`,
        onclick: () => drawMove !== null && play(drawMove),
      },
      cardElement(game.stock[0] ? hitotsuOtherSide(game.stock[0]) : null),
      h("span", {}, stockCount),
    );
    const inPlay =
      top === null
        ? h("span", { class: "ht-card", "aria-hidden": "true", style: "visibility:hidden" })
        : cardElement(top, top[0] === "W" ? game.colour : undefined);
    if (top !== null) {
      inPlay.setAttribute("role", "img");
      inPlay.setAttribute("aria-label", hitotsuWords(top, language));
    }
    const pile = h("span", { class: "ht-pile", "data-testid": "ht-pile" }, inPlay, h("span", {}, t.inPlay));
    refill(
      root,
      h(
        "div",
        { class: "ht-seats" },
        ...game.players.map((player, seat) =>
          h(
            "div",
            { class: "ht-seat", "data-turn": !over && game.toPlay === seat },
            h("b", {}, player),
            h("span", {}, game.eliminated?.includes(seat) ? t.eliminated : t.cards(game.hands[seat]?.length ?? 0)),
            h("span", {}, t.points(game.scores[seat] ?? 0)),
          ),
        ),
      ),
      h(
        "div",
        { class: "ht-felt" },
        h(
          "div",
          { class: "ht-piles" },
          stock,
          h("span", { class: "ht-dir", "aria-hidden": "true" }, game.direction === 1 ? "↻" : "↺"),
          pile,
        ),
        h("p", { class: "ht-status", "aria-live": "polite" }, status),
        h("p", { class: "ht-news" }, newsLine(game, t, name)),
      ),
      h(
        "div",
        { class: "ht-hand" },
        ...(game.hands[0] ?? []).map((card) => {
          const button = h("button", {
            type: "button",
            "aria-label": hitotsuWords(card, language),
            disabled: !playable.includes(card),
            "data-playable": playable.includes(card),
            title: game.toPlay !== 0 && playable.includes(card) ? t.jumpIn : undefined,
            onclick: () => tapCard(card),
          });
          button.append(cardElement(card));
          return button;
        }),
      ),
      actions(),
    );
    schedule();
  }

  deal();
  render();

  return {
    game: () => game,
    restart(next = {}) {
      settings = { ...settings, ...next };
      if (next.seed === undefined) settings.seed = undefined;
      deal();
      sounds?.play("shuffle");
      sounds?.play("deal", { count: game.hands[0]?.length ?? 1, delay: 700 });
      render();
    },
    set(next) {
      if (next.sound !== undefined && next.sound !== current.sound) {
        ownSounds?.close();
        ownSounds = next.sound === true ? createCardSounds() : null;
        sounds = ownSounds ?? (typeof next.sound === "object" ? next.sound : null);
      }
      if (next.theme !== undefined || "cloth" in next) {
        const theme = next.theme ?? current.theme ?? {};
        for (const name of Object.keys(current.theme ?? {})) if (!(name in theme)) root.style.removeProperty(name);
        wear("cloth" in next ? next.cloth : current.cloth, theme);
      }
      current = { ...current, ...next };
      language = current.language ?? language;
      t = { ...hitotsuStrings(language), ...current.strings };
      if (settings.players === undefined) {
        const names = [t.you, ...game.players.slice(1).map((_, at) => t.computer(at + 1))];
        if (names.some((name, at) => game.players[at] !== name)) game = { ...game, players: names };
      }
      render();
    },
    destroy() {
      if (timer !== undefined) clearTimeout(timer);
      ownSounds?.close();
      root.remove();
    },
  };
}
