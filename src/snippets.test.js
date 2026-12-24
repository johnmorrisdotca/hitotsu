// The code the demo's panel hands over is the code in examples/, which `pnpm test:usage` builds and runs.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { embedAddress, snippet, USUAL } from "../demo/snippets.js";

const example = (file) => readFileSync(`examples/${file}`, "utf8").replace(/\r\n/g, "\n");

describe("the embed panel's code", () => {
  it("is, at the usual choices, the tested example of each way", () => {
    for (const [kind, file] of [
      ["module", "vite/main.ts"],
      ["react", "react/Table.tsx"],
      ["vue", "vue/Table.vue"],
      ["svelte", "svelte/Table.svelte"],
      ["angular", "angular/table.component.ts"],
    ])
      expect(example(file), kind).toBe(`${snippet(kind, USUAL)}\n`);
    expect(example("cdn-jsdelivr.html")).toContain(snippet("html", USUAL));
    expect(example("iframe.html")).toContain(snippet("iframe", USUAL));
  });

  it("carries every choice into the code and the embed page's address", () => {
    const chosen = { rules: "party", mode: "launcher", computers: 7, cloth: "wood", size: "small", lang: "ja" };
    expect(snippet("module", chosen)).toContain('mode: "launcher",\n  computers: "7",\n  cloth: "wood"');
    expect(snippet("iframe", chosen)).toContain('width="320"');
    expect(snippet("iframe", chosen)).toContain('title="色つきカードのテーブル"');
    expect(snippet("iframe", USUAL)).toContain('title="A colour-card table"');
    expect(embedAddress(chosen, "")).toBe("embed/?rules=party&mode=launcher&computers=7&cloth=wood&size=small&lang=ja");
  });
});
