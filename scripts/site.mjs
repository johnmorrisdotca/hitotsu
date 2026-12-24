// Builds the static demo for GitHub Pages into ./site: the table's page and the API reference, each put together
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
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { apiBody } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "hitotsu";
const ALT =
  "Hitotsu: a hand of seven cards from its own deck, fanned: a seven, skip, reverse, draw two, a nine, a wild and a wild draw four.";
const icon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect x='14' y='6' width='72' height='88' rx='12' fill='%23b5452c' stroke='%23fffdf8' stroke-width='6'/%3E%3Cpath d='M36 54 H64' stroke='%23fffdf8' stroke-width='9' stroke-linecap='round'/%3E%3C/svg%3E`;
const HEADER = {
  en: {
    name: "Hitotsu 一つ",
    what: "Colour-card game",
    description: "A colour-card shedding game against one to seven computers.",
  },
  ja: {
    name: "一つ Hitotsu",
    what: "カードゲーム",
    description: "1〜7人のコンピューターと遊べる、色と数字のカードゲームです。",
  },
};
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
const API_HEADER = {
  en: {
    name: "Hitotsu 一つ",
    what: "API reference",
    description: "Every export of the Hitotsu package, with its signature and its documentation.",
  },
  ja: {
    name: "一つ Hitotsu",
    what: "API リファレンス",
    description: "パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: ["Hitotsu draws its own deck (MIT). The card sounds are Kenney's (CC0)."],
      ja: ["カードの絵は Hitotsu のために描いたものです（MIT）。音は Kenney の作品（CC0）です。"],
    },
    { href: "https://github.com/johnmorrisdotca/hitotsu/blob/main/CREDITS.md" },
  );
const PARTS_SCRIPTS = `<script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`;
const frame = ({ title, description, links, body, scripts }) => `<!doctype html>
<html lang="en">
  <head>
    ${familyHead({ id, title, description, ogTitle: "Hitotsu 一つ — Colour-card shedding game for two to eight", ogDescription: "Match the colour or the number, and call Hitotsu! with one card left. Play against computers." })}
    <link rel="icon" href="${icon}" />
    <link rel="stylesheet" href="family.css" />
    <link rel="stylesheet" href="hitotsu.css" />
  </head>
  <body>
    <main>
      ${familyHeader({ id, links })}
      ${pageHeaderHtml(API_HEADER)}
${body}
      ${credits()}
      ${familyFooter({ id })}
    </main>
    <script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}
    ${scripts}
  </body>
</html>
`;

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
for (const file of ["hitotsu.css", "page.js", "snippets.js"]) cpSync(`demo/${file}`, `site/${file}`);
// The family stylesheet is copied into the demo, builder and docs. Keep its muted text above 4.5:1 in light mode.
writeFileSync("site/family.css", `${readFileSync(familyCssPath(), "utf8").trimEnd()}\n\n:root { --muted: #62665f; }\n`);
cpSync("dist", "site/dist", { recursive: true });

// The pages are demo/index.html, demo/builder.html and demo/embed/; each <!--family:key--> and <!--frame:key--> in
// them is replaced by the text below.
const filled = (file, parts, frameParts) =>
  readFileSync(`demo/${file}`, "utf8")
    .replace(/<!-- ?family:([A-Za-z]+) ?-->/g, (_match, key) => parts[key])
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
      { href: "builder.html", say: "pageBuilder" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}`,
};
writeFileSync("site/index.html", filled("index.html", parts, { header: pageHeaderHtml(HEADER), credits: credits() }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");

const api = apiBody();
writeFileSync(
  "site/api.html",
  frame({
    title: "Hitotsu 一つ — Colour-card shedding game for two to eight",
    description:
      "The API reference of the Hitotsu package: every export of every entry point, with its signature and its documentation, made from the source.",
    links: [{ href: "./", say: "pageBack" }],
    body: `      ${api.html}\n      ${familyUnreviewed({ id })}`,
    scripts: `<script type="module">
      const words = (pitch, back, name, nameLink, foot) => ({ pitch, pageBack: back, name, nameLink, foot });
      familyLanguage({
        id: "hitotsu",
        words: {
          en: words("Every export of every entry point, with its signature and its doc comment. Made from the source when the site is built, so it cannot fall behind the code.", "The table", "Hitotsu is Japanese for “one”: the call you make with one card left.", "About the name", "Open source under the MIT licence."),
          ja: words("すべてのエントリポイントのすべてのエクスポートを、シグネチャとドキュメントコメントつきで載せています。サイトをビルドするときにソースから作るので、コードとずれません。", "テーブル", "「ヒトツ」は「一つ」。手札が1枚になったときに言う言葉です。", "名前について（英語）", "MITライセンスのオープンソースです。"),
        },
      });
    </script>`,
  }),
);
console.log(`site/ is ready (${api.total} exports in api.html): serve it, or let the Pages workflow publish it.`);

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
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}`,
};
writeFileSync(
  "site/builder.html",
  filled("builder.html", builderParts, { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() }),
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
