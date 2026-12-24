// The code of "Put it in your page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/hitotsu/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/hitotsu/element/define";

/** The table's width at each size, in pixels, as the element draws it. */
export const WIDTHS = { small: 320, medium: 480, large: 640 };
const HEIGHTS = { small: [850, 950, 1050, 1150], medium: [730, 840, 940, 1050], large: [600, 710, 710, 820] };

/** How tall the frame is for this width and this many computers (1, 3, 5 or 7): the table and the credit line. */
export const frameHeight = ({ size, computers }) => HEIGHTS[size][(computers - 1) / 2];

export const USUAL = {
  rules: "classic",
  mode: "classic",
  computers: 3,
  cloth: "green",
  size: "medium",
  lang: "en",
};

/** The table's attributes for these choices: the mode and the cloth are written only when they are not the usual ones. */
export function tableAttributes({ rules, mode, computers, cloth, size, lang }) {
  return {
    rules,
    ...(mode === "classic" ? {} : { mode }),
    computers: String(computers),
    ...(cloth === "green" ? {} : { cloth }),
    size,
    lang,
  };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  return `${base}embed/?${new URLSearchParams(tableAttributes(choices))}`;
}

const tag = (choices) => {
  const attributes = Object.entries(tableAttributes(choices)).map(([name, value]) => `  ${name}="${value}"`);
  return `<hitotsu-table\n${attributes.join("\n")}\n></hitotsu-table>`;
};

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(tableAttributes(choices))
    .map(([name, value]) => `${pad}${name}: ${JSON.stringify(value)},`)
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
${tag(choices)}`;

const module = (choices) => `import "${DEFINE}";

const table = document.createElement("hitotsu-table");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  table.setAttribute(name, value);
document.querySelector("#hitotsu")!.append(table);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Table() {
  return createElement("hitotsu-table", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `<script setup lang="ts">
import "${DEFINE}";

const table = {
${object(choices, "  ")}
};
</script>

<template>
  <hitotsu-table v-bind="table"></hitotsu-table>
</template>`;

const svelte = (choices) => `<script lang="ts">
  import "${DEFINE}";

  const table = {
${object(choices, "    ")}
  };
</script>

<hitotsu-table {...table}></hitotsu-table>`;

const angular = (choices) => `import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "${DEFINE}";

@Component({
  selector: "app-table",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: \`<hitotsu-table
${Object.keys(tableAttributes(choices))
  .map((name) => `    [attr.${name}]="table['${name}']"`)
  .join("\n")}
  ></hitotsu-table>\`,
})
export class TableComponent {
  table = {
${object(choices, "    ")}
  };
}`;

const iframe = (choices, base) => `<iframe
  src="${embedAddress(choices, base).replace(/&/g, "&amp;")}"
  title="${choices.lang === "ja" ? "色つきカードのテーブル" : "A colour-card table"}"
  width="${WIDTHS[choices.size]}"
  height="${frameHeight(choices)}"
  loading="lazy"
  style="border: 0; max-width: 100%"
></iframe>`;

const WRITERS = { html, module, react, vue, angular, svelte, iframe };

export const snippet = (kind, choices, base = SITE) => WRITERS[kind](choices, base);
