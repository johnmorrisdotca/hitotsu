import { HITOTSU_STRINGS_FR } from "./strings-fr.ts";

/** Every table word, including embed errors; hosts may override them with strings.
 * @example
 * ```ts
 * import type { HitotsuStrings } from "@johnmorrisdotca/hitotsu";
 * const words: Partial<HitotsuStrings> = { embedError: "Check the table settings." };
 * console.log(words.embedError);
 * ```
 */
export type HitotsuStrings = {
  /** Shown when a local embed cannot mount with its settings. */
  embedError?: string;
  you: string;
  computer: (n: number) => string;
  yourTurn: string;
  toPlay: (who: string) => string;
  follow: (colour: string) => string;
  facing: (who: string, count: number) => string;
  drew: (who: string) => string;
  challengeOpen: (who: string, by: string) => string;
  cards: (count: number) => string;
  points: (count: number) => string;
  draw: string;
  keep: string;
  take: (count: number) => string;
  challenge: string;
  call: string;
  called: string;
  pickColour: string;
  swapWith: (who: string) => string;
  jumpIn: string;
  won: (who: string) => string;
  again: string;
  stock: (count: number) => string;
  /** The label under the card in play, matching the one under the draw pile so the two sit level. "In play" when left out. */
  inPlay?: string;
  colour: Record<"R" | "Y" | "G" | "B", string> & Partial<Record<"P" | "O" | "T" | "V", string>>;
  mustPlay?: (who: string) => string;
  takeColour?: string;
  challengeDraw?: (who: string, by: string) => string;
  eliminated?: string;
  news: {
    flipped?: string;
    eliminated?: (who: string) => string;
    caught: (who: string) => string;
    took: (who: string, count: number) => string;
    challenge: (who: string, by: string, guilty: boolean, flip?: boolean) => string;
    swap: (who: string, other: string) => string;
    rotate: string;
    jump: (who: string) => string;
    /** `you` is true when the seat skipped is the person at this screen. */
    skipped: (who: string, you: boolean) => string;
    reversed: string;
    drew: (who: string, count: number) => string;
  };
};

/** Native interface, settings and words for host code.
 * @example
 * ```ts
 * import { HITOTSU_STRINGS } from "@johnmorrisdotca/hitotsu";
 * console.log(HITOTSU_STRINGS.you);
 * ```
 */
export const HITOTSU_STRINGS: Required<HitotsuStrings> = {
  embedError: "The table could not be shown. Check its settings.",
  you: "You",
  computer: (n) => `Computer ${n}`,
  yourTurn: "Your turn",
  toPlay: (who) => `${who} to play`,
  follow: (colour) => `Play ${colour}, the same number or symbol, or a wild.`,
  facing: (who, count) => `${who} must take ${count}, or stack a draw card.`,
  drew: (who) => `${who} drew: play that card, or keep it.`,
  challengeOpen: (who, by) => `${who} may challenge ${by}'s Wild Draw Four, or take it.`,
  cards: (count) => (count === 1 ? "1 card" : `${count} cards`),
  points: (count) => `${count} pts`,
  draw: "Draw",
  keep: "Keep it",
  take: (count) => `Take ${count}`,
  challenge: "Challenge",
  call: "Call Hitotsu!",
  called: "Hitotsu! called",
  pickColour: "Choose a colour",
  swapWith: (who) => `Swap with ${who}`,
  jumpIn: "Jump in!",
  won: (who) => `${who} won.`,
  again: "Play again",
  stock: (count) => `${count} left to draw`,
  inPlay: "In play",
  colour: { R: "red", Y: "yellow", G: "green", B: "blue", P: "pink", O: "orange", T: "teal", V: "violet" },
  mustPlay: (who) => `${who} must play the card just drawn.`,
  takeColour: "Draw to the chosen colour",
  challengeDraw: (who, by) => `${who} may challenge ${by}'s wild draw, or take it.`,
  eliminated: "Out",
  news: {
    flipped: "Every card turns over.",
    eliminated: (who) => `${who} reached 25 cards and is out.`,
    caught: (who) => `${who} forgot to call Hitotsu!: two cards.`,
    took: (who, count) => `${who} took ${count}.`,
    challenge: (who, by, guilty) =>
      guilty ? `${who} challenged ${by}, who had the colour.` : `${who} challenged ${by}, who did not have the colour.`,
    swap: (who, other) => `${who} swapped hands with ${other}.`,
    rotate: "Every hand passed on.",
    jump: (who) => `${who} jumped in!`,
    skipped: (who, you) => `${who} ${you ? "are" : "is"} skipped.`,
    reversed: "Play turns round.",
    drew: (who, count) => `${who} drew ${count === 1 ? "a card" : `${count} cards`}.`,
  },
};

/**
 * The table's words in Japanese. Not yet reviewed by a native reader: a
 * "Fix a translation" issue, naming the string, is welcome.
 * @example
 * ```ts
 * import { HITOTSU_STRINGS_JA } from "@johnmorrisdotca/hitotsu";
 * console.log(HITOTSU_STRINGS_JA.you);
 * ```
 */
export const HITOTSU_STRINGS_JA: Required<HitotsuStrings> = {
  embedError: "テーブルを表示できません。設定を確認してください。",
  you: "あなた",
  computer: (n) => `コンピューター${n}`,
  yourTurn: "あなたの番",
  toPlay: (who) => `${who}の番`,
  follow: (colour) => `${colour}、同じ数字か記号、またはワイルドを出します。`,
  facing: (who, count) => `${who}は${count}枚引くか、ドローカードを重ねます。`,
  drew: (who) => `${who}が引きました。そのカードを出すか、持っておきます。`,
  challengeOpen: (who, by) => `${who}は${by}のワイルドドローフォーに挑戦するか、引きます。`,
  cards: (count) => `${count}枚`,
  points: (count) => `${count}点`,
  draw: "引く",
  keep: "持っておく",
  take: (count) => `${count}枚引く`,
  challenge: "挑戦",
  call: "ヒトツ！と言う",
  called: "ヒトツ！と言いました",
  pickColour: "色を選ぶ",
  swapWith: (who) => `${who}と手札を交換`,
  jumpIn: "割り込み！",
  won: (who) => `${who}の勝ち。`,
  again: "もう一度",
  stock: (count) => `山札あと${count}枚`,
  inPlay: "場のカード",
  colour: { R: "赤", Y: "黄", G: "緑", B: "青", P: "ピンク", O: "オレンジ", T: "青緑", V: "紫" },
  mustPlay: (who) => `${who}は今引いたカードを出します。`,
  takeColour: "選んだ色が出るまで引く",
  challengeDraw: (who, by) => `${who}は${by}のワイルドドローに挑戦するか、引きます。`,
  eliminated: "脱落",
  news: {
    flipped: "すべてのカードを裏返します。",
    eliminated: (who) => `${who}は手札が25枚以上になり、脱落しました。`,
    caught: (who) => `${who}は「ヒトツ！」と言い忘れました。2枚引きます。`,
    took: (who, count) => `${who}は${count}枚引きました。`,
    challenge: (who, by, guilty) =>
      guilty
        ? `${who}が${by}に挑戦しました。${by}はその色を持っていました。`
        : `${who}が${by}に挑戦しました。${by}はその色を持っていませんでした。`,
    swap: (who, other) => `${who}は${other}と手札を交換しました。`,
    rotate: "全員の手札が回りました。",
    jump: (who) => `${who}が割り込みました！`,
    skipped: (who) => `${who}は飛ばされます。`,
    reversed: "順番が逆になります。",
    drew: (who, count) => `${who}が${count}枚引きました。`,
  },
};

/** The languages the table speaks: English, and Japanese (`"ja"`).
 *
 * @example
 * ```ts
 * import type { HitotsuLanguage } from "@johnmorrisdotca/hitotsu";
 *
 *
 * const value: HitotsuLanguage = "ja";
 * console.log(value);
 * ```
 */
export type HitotsuLanguage = "en" | "ja" | "fr";

/** The table's words in a language: `HITOTSU_STRINGS` for `"en"`, `HITOTSU_STRINGS_JA` for `"ja"`, `HITOTSU_STRINGS_FR` for `"fr"`.
 *
 * @param language - English, Japanese or French for the displayed words.
 * @returns The complete native string table for the requested language.
 * @example
 * ```ts
 * import { hitotsuStrings } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(hitotsuStrings("ja").yourTurn);
 * ```
 */
export function hitotsuStrings(language: HitotsuLanguage): Required<HitotsuStrings> {
  return language === "ja" ? HITOTSU_STRINGS_JA : language === "fr" ? HITOTSU_STRINGS_FR : HITOTSU_STRINGS;
}

/** The language a language tag such as `"ja"`, `"ja-JP"` or `"en-GB"` asks for: Japanese for any `ja`, French for any `fr`, English for everything else, and for nothing.
 *
 * @param tag - The language tag to interpret.
 * @returns The language a language tag such as `"ja"`, `"ja-JP"` or `"en-GB"` asks for: Japanese for any `ja`, French for any `fr`, English for everything else, and for nothing.
 * @example
 * ```ts
 * import { hitotsuLanguageOf } from "@johnmorrisdotca/hitotsu";
 *
 * console.log(hitotsuLanguageOf("ja-JP"));
 * ```
 */
export function hitotsuLanguageOf(tag: string | null | undefined): HitotsuLanguage {
  return /^ja(?:[-_]|$)/i.test(tag ?? "") ? "ja" : /^fr(?:[-_]|$)/i.test(tag ?? "") ? "fr" : "en";
}
