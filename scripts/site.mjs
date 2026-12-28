// Builds the static demo for GitHub Pages into ./site: the table's page and the builder, each put together
// from the family's shared header and footer (from Kazoku UI)
// and this package's own page, the two stylesheets, and the compiled library.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "hitotsu";
const ALT =
  "Hitotsu: a hand of seven cards from its own deck, fanned: a seven, skip, reverse, draw two, a nine, a wild and a wild draw four.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='14' y='6' width='72' height='88' rx='12' fill='%23b5452c' stroke='%23fffdf8' stroke-width='6'/%3E%3Cpath d='M36 54 H64' stroke='%23fffdf8' stroke-width='9' stroke-linecap='round'/%3E%3C/svg%3E`;
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
const BUILDER_HEADER = {
  en: {
    name: "Hitotsu 一つ",
    what: "Embed builder",
    description: "Choose rules and a seed, and copy the code for your page.",
  },
  ja: {
    name: "一つ Hitotsu",
    what: "埋め込みコードの作成",
    description: "ルールとシードを選んで、ページに入れるコードをコピーできます。",
  },
};
const PARTS_SCRIPTS = `<script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["hitotsu.css", "page.js", "snippets.js"]) cpSync(`demo/${file}`, `site/${file}`);
cpSync(familyCssPath(), "site/family.css");
cpSync("dist", "site/dist", { recursive: true });

// The pages are demo/index.html, demo/builder.html and demo/embed/; each <!--family:key--> and <!--frame:key--> in
// them is replaced by the text below.
const filled = (file, parts, frameParts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (match, key) => parts[key] ?? match)
    .replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frameParts[key]);
const parts = {
  head: familyHead({
    id,
    title: "Hitotsu 一つ — Colour-card shedding game for two to eight",
    description:
      "Play Hitotsu against one to seven computers: match the colour or the number, and call Hitotsu! with one card left. Classic rules or party mode, in English and Japanese. Free and open source.",
    ogTitle: "Hitotsu 一つ — Colour-card shedding game for two to eight",
    ogDescription: "Match the colour or the number, and call Hitotsu! with one card left. Play against computers.",
  }),
  thumbnail: thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  icon,
  header: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href }),
  script: `<script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}`,
};
writeFileSync(
  "site/index.html",
  withFamilyTabs(filled("index.html", parts, {}), {
    id,
    own: [{ id: "deck", en: "The deck", ja: "カード一覧" }],
    api: "api.html",
  }),
);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Hitotsu 一つ — Colour-card shedding game for two to eight",
    description: "Choose rules and a seed, preview a colour-card table and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href }),
  script: `<script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}`,
};
writeFileSync(
  "site/builder.html",
  filled("builder.html", builderParts, {
    header: pageHeaderHtml(BUILDER_HEADER),
    credits: pageCreditsHtml({ en: [credits.en], ja: [credits.ja] }, { href: credits.href }),
  }),
);
cpSync("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);

// The embed page carries the small credit line.
const embedCredits = pageCreditsHtml(
  { en: ["Cards from the Hitotsu package (MIT)."], ja: ["Hitotsu パッケージのカードです（MIT）。"] },
  { href: "https://johnmorrisdotca.github.io/hitotsu/", embed: true },
);
writeFileSync(
  "site/embed/index.html",
  readFileSync("site/embed/index.html", "utf8").replace("<!--frame:credits-->", embedCredits),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": Kazoku UI's embed panel, filled with this package's choices and code.
await bundle({
  entryPoints: ["demo/embed-panel.js"],
  outfile: "site/embed-panel.js",
  external: ["./dist/*"],
});
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");
