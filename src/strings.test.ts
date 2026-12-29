import { describe, expect, it } from "vitest";

import { hitotsuWords } from "./deck.ts";
import { HITOTSU_STRINGS, HITOTSU_STRINGS_JA, hitotsuLanguageOf, hitotsuStrings } from "./ui/strings.ts";
import { HITOTSU_STRINGS_FR } from "./ui/strings-fr.ts";

describe("the table's languages", () => {
  it("read a language tag: Japanese for any ja, French for any fr, English for anything else, and for nothing", () => {
    expect(["ja", "ja-JP", "JA", "ja_JP"].map(hitotsuLanguageOf)).toEqual(["ja", "ja", "ja", "ja"]);
    expect(["fr", "fr-CA", "FR", "fr_FR"].map(hitotsuLanguageOf)).toEqual(["fr", "fr", "fr", "fr"]);
    expect(["en", "en-GB", "jam", "fry", "", null, undefined].map(hitotsuLanguageOf)).toEqual([
      "en",
      "en",
      "en",
      "en",
      "en",
      "en",
      "en",
    ]);
  });

  it("hand back each language's own words", () => {
    expect(hitotsuStrings("en")).toBe(HITOTSU_STRINGS);
    expect(hitotsuStrings("ja")).toBe(HITOTSU_STRINGS_JA);
    expect(hitotsuStrings("fr")).toBe(HITOTSU_STRINGS_FR);
    expect(HITOTSU_STRINGS_JA.you).toBe("あなた");
    expect(HITOTSU_STRINGS_JA.call).toContain("ヒトツ");
  });

  it("have the same shape: every English word has a Japanese one of the same kind", () => {
    const shape = (strings: object): string[] =>
      Object.entries(strings).flatMap(([key, value]) =>
        typeof value === "object" ? shape(value).map((inner) => `${key}.${inner}`) : [`${key}:${typeof value}`],
      );
    expect(shape(HITOTSU_STRINGS_JA)).toEqual(shape(HITOTSU_STRINGS));
    expect(shape(HITOTSU_STRINGS_FR)).toEqual(shape(HITOTSU_STRINGS));
  });

  it("name a card in Japanese for a screen reader", () => {
    expect(hitotsuWords("R50", "ja")).toBe("赤の5");
    expect(hitotsuWords("BD1", "ja")).toBe("青のドロー2");
    expect(hitotsuWords("BS0", "ja")).toBe("青のスキップ");
    expect(hitotsuWords("GR0", "ja")).toBe("緑のリバース");
    expect(hitotsuWords("WW0", "ja")).toBe("ワイルド");
    expect(hitotsuWords("WF0", "ja")).toBe("ワイルドドローフォー");
    expect(hitotsuWords("R50", "fr")).toBe("cinq rouge");
    expect(hitotsuWords("WF0", "fr")).toBe("joker +4");
    expect(hitotsuWords("R50")).toBe("red five");
    expect(hitotsuWords("WF0", "en")).toBe("wild draw four");
  });

  it("names the new actions and the dark colours in all three languages", () => {
    expect(hitotsuWords("RK0")).toBe("red discard all");
    expect(hitotsuWords("WQ0", "ja")).toBe("ワイルド色ルーレット");
    expect(hitotsuWords("WZ0", "fr")).toBe("joker +10");
    expect(hitotsuWords("PX0d")).toBe("pink flip");
    expect(hitotsuWords("VE0d", "ja")).toBe("紫の全員スキップ");
    expect(hitotsuWords("TH0d", "fr")).toBe("+5 turquoise");
    expect(hitotsuWords("WC0d")).toBe("wild draw colour");
    expect(HITOTSU_STRINGS.news.eliminated?.("Aki")).toContain("25");
    expect(HITOTSU_STRINGS_JA.news.flipped).toContain("裏返");
    expect(HITOTSU_STRINGS_FR.news.challenge("Aki", "Ben", true)).toContain("joker +4");
    expect(HITOTSU_STRINGS_FR.news.challenge("Aki", "Ben", true, true)).toContain("joker joué");
  });

  it("say French lines that agree with the person at this screen", () => {
    const fr = HITOTSU_STRINGS_FR;
    expect(fr.won(fr.you)).toBe("Vous avez gagné.");
    expect(fr.won(fr.computer(2))).toBe("Ordinateur 2 a gagné.");
    expect(fr.news.swap(fr.you, "Ordinateur 1")).toBe("Vous avez échangé votre main avec Ordinateur 1.");
    expect(fr.news.drew("Ordinateur 3", 1)).toBe("Ordinateur 3 a pioché une carte.");
    expect(fr.cards(0)).toBe("0 carte");
  });
});
