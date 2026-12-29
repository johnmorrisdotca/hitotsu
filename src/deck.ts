import { HITOTSU_COLOURS, HITOTSU_DARK_COLOURS, HITOTSU_POINTS } from "./constants.ts";
import { mixSeed, seededRandom, shuffled } from "./random.ts";
import type { HitotsuCard, HitotsuColour, HitotsuMode } from "./types.ts";

/**
 * HITOTSU'S DECK, as the rules see it: 108 short names. Each colour has one
 * zero, two of each number one to nine, and two each of Skip, Reverse and
 * Draw Two; then four Wilds and four Wild Draw Fours.
 *
 * A name is its colour letter, its face and its copy (`R50`, `R51`), so a
 * hand of two red fives holds two different names and a rule can take one of
 * them away without the other.
 *
 * @example
 * ```ts
 * import { SKIP } from "@johnmorrisdotca/hitotsu";
 * console.log(SKIP);
 * ```
 */

export const SKIP = "S";
/** The face code for a Reverse card.
 *
 * @example
 * ```ts
 * import { REVERSE } from "@johnmorrisdotca/hitotsu";
 * console.log(REVERSE);
 * ```
 */
export const REVERSE = "R";
/** The face code for a Draw Two card.
 *
 * @example
 * ```ts
 * import { DRAW_TWO } from "@johnmorrisdotca/hitotsu";
 * console.log(DRAW_TWO);
 * ```
 */
export const DRAW_TWO = "D";
/** The face code for a Wild card.
 *
 * @example
 * ```ts
 * import { WILD } from "@johnmorrisdotca/hitotsu";
 * console.log(WILD);
 * ```
 */
export const WILD = "W";
/** The face code for a Wild Draw Four card.
 *
 * @example
 * ```ts
 * import { WILD_FOUR } from "@johnmorrisdotca/hitotsu";
 * console.log(WILD_FOUR);
 * ```
 */
export const WILD_FOUR = "F";

const FACES_TWICE = ["1", "2", "3", "4", "5", "6", "7", "8", "9", SKIP, REVERSE, DRAW_TWO];

/** Every card, in the deck's own order.
 *
 * @example
 * ```ts
 * import { HITOTSU_DECK } from "@johnmorrisdotca/hitotsu";
 * console.log(HITOTSU_DECK.slice(0, 8));
 * ```
 */
export const HITOTSU_DECK: readonly HitotsuCard[] = [
  ...HITOTSU_COLOURS.flatMap((colour) => [
    `${colour}00`,
    ...FACES_TWICE.flatMap((face) => [`${colour}${face}0`, `${colour}${face}1`]),
  ]),
  ...[0, 1, 2, 3].flatMap((copy) => [`W${WILD}${copy}`, `W${WILD_FOUR}${copy}`]),
];

/** The cards of the all-wild deck: 112 wilds, none of them with a colour: 32 plain, 24 each of Skip and Reverse, 20 Draw Two and 12 Wild Draw Four. Fewer of the draw cards than a classic deck has per card, because every card here may be played on any other, and with more of them hands only ever grow.
 *
 * @example
 * ```ts
 * import { HITOTSU_ALL_WILD_DECK } from "@johnmorrisdotca/hitotsu";
 * console.log(HITOTSU_ALL_WILD_DECK.length);
 * ```
 */
export const HITOTSU_ALL_WILD_DECK: readonly HitotsuCard[] = [
  ...Array.from({ length: 32 }, (_, copy) => `W${WILD}${copy}`),
  ...[SKIP, REVERSE].flatMap((face) => Array.from({ length: 24 }, (_, copy) => `W${face}${copy}`)),
  ...Array.from({ length: 20 }, (_, copy) => `W${DRAW_TWO}${copy}`),
  ...Array.from({ length: 12 }, (_, copy) => `W${WILD_FOUR}${copy}`),
];

/** The 168 Ruthless cards, including Discard All, Skip Everyone and four kinds of wild draw.
 *
 * @example
 * ```ts
 * import { HITOTSU_RUTHLESS_DECK } from "@johnmorrisdotca/hitotsu";
 * console.log(HITOTSU_RUTHLESS_DECK.length);
 * ```
 */
export const HITOTSU_RUTHLESS_DECK: readonly HitotsuCard[] = [
  ...HITOTSU_DECK.filter((card) => card[0] !== "W"),
  ...HITOTSU_COLOURS.flatMap((colour) => ["L", "K", "E"].flatMap((face) => [`${colour}${face}0`, `${colour}${face}1`])),
  ...Array.from({ length: 12 }, (_, copy) => `WW${copy}`),
  ...["J", "U", "Z", "Q"].flatMap((face) => Array.from({ length: 8 }, (_, copy) => `W${face}${copy}`)),
];

function flipFaces(colours: readonly HitotsuColour[], actions: string, wild: string, side: string): HitotsuCard[] {
  return [
    ...colours.flatMap((colour) =>
      [...`123456789${actions}`].flatMap((face) => [`${colour}${face}0${side}`, `${colour}${face}1${side}`]),
    ),
    ...[0, 1, 2, 3].flatMap((copy) => [`WW${copy}${side}`, `W${wild}${copy}${side}`]),
  ];
}

/** The 112 Flip cards, light side up. The last letter of a Flip card is l or d for light or dark.
 *
 * @example
 * ```ts
 * import { HITOTSU_FLIP_DECK } from "@johnmorrisdotca/hitotsu";
 * console.log(HITOTSU_FLIP_DECK.length);
 * ```
 */
export const HITOTSU_FLIP_DECK: readonly HitotsuCard[] = flipFaces(HITOTSU_COLOURS, "ARSX", "N", "l");

// Pair the faces once, before any deal, so a card keeps its other face through every shuffle.
const dark = shuffled(flipFaces(HITOTSU_DARK_COLOURS, "HREX", "C", "d"), seededRandom(1));
const opposite = new Map<HitotsuCard, HitotsuCard>();
for (const [index, light] of HITOTSU_FLIP_DECK.entries()) {
  opposite.set(light, dark[index]!);
  opposite.set(dark[index]!, light);
}

/** The other face of a Flip card, or null for a card with a plain back.
 *
 * @param card - The face showing.
 * @returns The same physical card turned over, or null for a card with a plain back.
 * @example
 * ```ts
 * import { hitotsuOtherSide } from "@johnmorrisdotca/hitotsu";
 * console.log(hitotsuOtherSide("R10l"));
 * ```
 */
export function hitotsuOtherSide(card: HitotsuCard): HitotsuCard | null {
  return opposite.get(card) ?? null;
}

const EVERY_CARD = new Set([...HITOTSU_DECK, ...HITOTSU_ALL_WILD_DECK, ...HITOTSU_RUTHLESS_DECK, ...opposite.keys()]);

/** Whether an unknown value is an actual physical card id from the deck.
 *
 * @param value - The unknown card, move or rules value to validate.
 * @returns Whether an unknown value is an actual physical card id from the deck.
 * @example
 * ```ts
 * import { isHitotsuCard } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(isHitotsuCard("R70"));
 * ```
 */
export function isHitotsuCard(value: unknown): value is HitotsuCard {
  return typeof value === "string" && EVERY_CARD.has(value);
}

/** A card's colour, or null for a wild.
 *
 * @param card - The physical card id; null draws the back where supported.
 * @returns The card’s colour, or null for a wild card.
 * @example
 * ```ts
 * import { colourOf } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(colourOf("WW0"));
 * ```
 */
export function colourOf(card: HitotsuCard): HitotsuColour | null {
  return card[0] === "W" ? null : (card[0] as HitotsuColour);
}

/** A card's face: a digit or an action code.
 *
 * @param card - The physical card id; null draws the back where supported.
 * @returns A card's face: a digit or a letter for an action.
 * @example
 * ```ts
 * import { faceOf } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(faceOf("R70"));
 * ```
 */
export function faceOf(card: HitotsuCard): string {
  return card[1] ?? "";
}

/** Whether two cards are the same card to play (the two red fives are).
 *
 * @param a - The first physical card.
 * @param b - The second physical card.
 * @returns Whether two cards are the same card to play (the two red fives are).
 * @example
 * ```ts
 * import { identical } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(identical("R50", "R51"));
 * ```
 */
export function identical(a: HitotsuCard, b: HitotsuCard): boolean {
  return a.slice(0, 2) === b.slice(0, 2);
}

/** Whether a card is wild.
 *
 * @param card - The physical card id; null draws the back where supported.
 * @returns Whether a card is wild.
 * @example
 * ```ts
 * import { isWild } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(isWild("WF0"));
 * ```
 */
export function isWild(card: HitotsuCard): boolean {
  return card[0] === "W";
}

/** Whether a card makes somebody draw.
 *
 * @param card - The physical card id; null draws the back where supported.
 * @returns Whether a card makes somebody draw.
 * @example
 * ```ts
 * import { isDrawCard } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(isDrawCard("RD0"));
 * ```
 */
export function isDrawCard(card: HitotsuCard): boolean {
  return /^[ADFNHLJUZCQ]$/.test(faceOf(card));
}

/** Whether a card is a number, 0 to 9.
 *
 * @param card - The physical card id; null draws the back where supported.
 * @returns Whether a card is a number, 0 to 9.
 * @example
 * ```ts
 * import { isNumber } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(isNumber("R70"));
 * ```
 */
export function isNumber(card: HitotsuCard): boolean {
  return !isWild(card) && /\d/.test(faceOf(card));
}

/** What a card left in hand is worth to the player who went out.
 *
 * @param card - The physical card id; null draws the back where supported.
 * @returns What a card left in hand is worth to the player who went out.
 * @example
 * ```ts
 * import { hitotsuPoints } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(hitotsuPoints("WF0"));
 * ```
 */
export function hitotsuPoints(card: HitotsuCard): number {
  if (isWild(card)) return HITOTSU_POINTS.wild;
  return isNumber(card) ? Number(faceOf(card)) : HITOTSU_POINTS.action;
}

/** A hand as a player holds it: by colour, numbers then actions, the wilds last.
 *
 * @param hand - The hand number for deterministic shuffling, or the held cards where an array is accepted.
 * @returns A hand as a player holds it: by colour, numbers then actions, the wilds last.
 * @example
 * ```ts
 * import { sortHitotsu } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(sortHitotsu(["WW0", "B20", "R70"]));
 * ```
 */
export function sortHitotsu(hand: readonly HitotsuCard[]): HitotsuCard[] {
  const faces = "0123456789SRDWFAXNEHLKJUZQC";
  const colours = hand[0]?.endsWith("d") ? HITOTSU_DARK_COLOURS : HITOTSU_COLOURS;
  const key = (card: HitotsuCard) =>
    (isWild(card) ? 400 : colours.indexOf(card[0] as HitotsuColour) * 100) + faces.indexOf(faceOf(card));
  return [...hand].sort((a, b) => key(a) - key(b) || a.localeCompare(b));
}

const COLOUR_WORDS: Record<HitotsuColour, string> = {
  R: "red",
  Y: "yellow",
  G: "green",
  B: "blue",
  P: "pink",
  O: "orange",
  T: "teal",
  V: "violet",
};
const FACE_WORDS: Record<string, string> = {
  S: "skip",
  R: "reverse",
  D: "draw two",
  W: "wild",
  F: "wild draw four",
  A: "draw one",
  N: "wild draw two",
  X: "flip",
  E: "skip everyone",
  H: "draw five",
  C: "wild draw colour",
  L: "draw four",
  K: "discard all",
  J: "wild reverse draw four",
  U: "wild draw six",
  Z: "wild draw ten",
  Q: "wild colour roulette",
};

const COLOUR_WORDS_JA: Record<HitotsuColour, string> = {
  R: "赤",
  Y: "黄",
  G: "緑",
  B: "青",
  P: "ピンク",
  O: "オレンジ",
  T: "青緑",
  V: "紫",
};
const FACE_WORDS_JA: Record<string, string> = {
  S: "スキップ",
  R: "リバース",
  D: "ドロー2",
  W: "ワイルド",
  F: "ワイルドドローフォー",
  A: "ドロー1",
  N: "ワイルドドロー2",
  X: "フリップ",
  E: "全員スキップ",
  H: "ドロー5",
  C: "ワイルドドローカラー",
  L: "ドロー4",
  K: "ディスカードオール",
  J: "ワイルドリバースドロー4",
  U: "ワイルドドロー6",
  Z: "ワイルドドロー10",
  Q: "ワイルド色ルーレット",
};

const COLOUR_WORDS_FR: Record<HitotsuColour, string> = {
  R: "rouge",
  Y: "jaune",
  G: "vert",
  B: "bleu",
  P: "rose",
  O: "orange",
  T: "turquoise",
  V: "violet",
};
const FACE_WORDS_FR: Record<string, string> = {
  S: "passe ton tour",
  R: "changement de sens",
  D: "+2",
  W: "joker",
  F: "joker +4",
  A: "+1",
  N: "joker +2",
  X: "retourne les cartes",
  E: "passez tous votre tour",
  H: "+5",
  C: "joker pioche couleur",
  L: "+4",
  K: "défausse de la couleur",
  J: "joker changement de sens +4",
  U: "joker +6",
  Z: "joker +10",
  Q: "joker roulette des couleurs",
};

/** A colour’s name in English, Japanese or French.
 *
 * @param colour - The colour to name.
 * @param language - English, Japanese or French for the displayed words.
 * @returns A colour’s name in English, Japanese or French.
 * @example
 * ```ts
 * import { colourWords } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(colourWords("R", "ja"));
 * ```
 */
export function colourWords(colour: HitotsuColour, language: "en" | "ja" | "fr" = "en"): string {
  return (language === "ja" ? COLOUR_WORDS_JA : language === "fr" ? COLOUR_WORDS_FR : COLOUR_WORDS)[colour];
}

/** "red five", "blue draw two", "wild draw four", as a sentence and a screen reader say it; in Japanese, "赤の5", "青のドロー2", "ワイルドドローフォー".
 *
 * @param card - The physical card id; null draws the back where supported.
 * @param language - English, Japanese or French for the displayed words.
 * @returns "red five", "blue draw two", "wild draw four", as a sentence and a screen reader say it; in Japanese, "赤の5", "青のドロー2", "ワイルドドローフォー".
 * @example
 * ```ts
 * import { hitotsuWords } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(hitotsuWords("R70", "en"));
 * ```
 */
export function hitotsuWords(card: HitotsuCard, language: "en" | "ja" | "fr" = "en"): string {
  const face = faceOf(card);
  if (language === "fr") {
    const named =
      FACE_WORDS_FR[face] ??
      ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"][Number(face)] ??
      face;
    const colour = colourOf(card);
    if (colour === null) return [SKIP, REVERSE, DRAW_TWO].includes(face) ? `${named} joker` : named;
    return `${named} ${COLOUR_WORDS_FR[colour]}`;
  }
  if (language === "ja") {
    const named = FACE_WORDS_JA[face] ?? face;
    const colour = colourOf(card);
    // A skip, a reverse or a draw two with no colour is a wild one.
    if (colour === null) return [SKIP, REVERSE, DRAW_TWO].includes(face) ? `ワイルドの${named}` : named;
    return `${COLOUR_WORDS_JA[colour]}の${named}`;
  }
  const named =
    FACE_WORDS[face] ??
    ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine"][Number(face)] ??
    face;
  const colour = colourOf(card);
  if (colour === null) return [SKIP, REVERSE, DRAW_TWO].includes(face) ? `wild ${named}` : named;
  return `${COLOUR_WORDS[colour]} ${named}`;
}

/** The deck shuffled for one hand of one game: the same seed and hand always the same order.
 *
 * @param seed - The numeric seed that reproduces the same random sequence or deal.
 * @param hand - The hand number for deterministic shuffling, or the held cards where an array is accepted.
 * @param mode - The table's mode, which chooses the deck.
 * @returns The deck shuffled for one hand of one game: the same seed and hand always the same order.
 * @example
 * ```ts
 * import { shuffledHitotsu } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(shuffledHitotsu(42, 0).slice(0, 7));
 * ```
 */
export function shuffledHitotsu(seed: number, hand: number, mode: HitotsuMode = "classic"): HitotsuCard[] {
  const deck = {
    classic: HITOTSU_DECK,
    launcher: HITOTSU_DECK,
    "all-wild": HITOTSU_ALL_WILD_DECK,
    ruthless: HITOTSU_RUTHLESS_DECK,
    flip: HITOTSU_FLIP_DECK,
  };
  return shuffled(deck[mode], seededRandom(mixSeed(seed, hand)));
}

/** These cards shuffled again, the same way for the same seed and salt: a pile turned over to make a new stock.
 *
 * @param cards - The cards to reshuffle, in their current order.
 * @param seed - The numeric seed that reproduces the same random sequence or deal.
 * @param salt - The extra integer mixed with the seed for this reshuffle.
 * @returns These cards shuffled again, the same way for the same seed and salt: a pile turned over to make a new stock.
 * @example
 * ```ts
 * import { reshuffledHitotsu } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(reshuffledHitotsu(["R70", "B20", "WW0"], 42, 1));
 * ```
 */
export function reshuffledHitotsu(cards: readonly HitotsuCard[], seed: number, salt: number): HitotsuCard[] {
  return shuffled(cards, seededRandom(mixSeed(seed, salt)));
}
