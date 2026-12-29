import { HITOTSU_EMBED_OPTION_KEYS, HitotsuTableElement } from "./dist/element.js";
import { SEED_MOST, VERSION } from "./dist/index.js";
import "./dist/element-define.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose the rules and a seed, preview a colour-card table and copy the embed code.",
    name: "Hitotsu means one in Japanese: the call with one card left.",
    nameLink: "About the name",
    foot: "The link includes setup only. Events use seat labels and the frame stores no play.",
    toGallery: "The colour-card table",
    makerTable: "A colour-card table",
    makerTableSays: "Play the native table against one to seven computers.",
    copyLink: "Copy a link to this table",
    badSeed: "Choose a whole seed from 1 to 2147483647.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "ルールとシードを選び、カードのテーブルをプレビューで確認して、埋め込むコードをコピーできます。",
    name: "「ヒトツ」は「一つ」。手札が1枚になったときに言う言葉です。",
    nameLink: "名前について",
    foot: "リンクには設定だけが入ります。イベントには席の番号を使い、埋め込みはプレイを保存しません。",
    toGallery: "色つきカードのテーブル",
    makerTable: "色つきカードのテーブル",
    makerTableSays: "1〜7人のコンピューターと対戦できます。",
    copyLink: "このテーブルへのリンクをコピー",
    badSeed: "シードは1〜2147483647の整数で指定してください。",
  },
};
const nativeNames = {
  rules: "rules",
  computers: "computers",
  points: "size",
  seed: "seed",
  lang: "language",
  sound: "sound",
  cloth: "cloth",
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "table",
  names: { table: id, ...(nativeNames[id] ? { mount: nativeNames[id] } : {}) },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const options = [
  row(
    "rules",
    "choice",
    ["Rules", "Classic or party house rules."],
    ["ルール", "クラシックかパーティーのルールです。"],
    {
      default: "classic",
      choices: ["classic", "party"],
      choiceLabels: { ja: { classic: "クラシック", party: "パーティー" } },
    },
  ),
  row(
    "mode",
    "choice",
    ["Mode", "Choose Classic, Wilds only, Launcher, Ruthless or the two-sided Flip deck."],
    ["モード", "クラシック、ワイルドのみ、ランチャー、ルースレス、両面のフリップから選びます。"],
    {
      default: "classic",
      choices: ["classic", "all-wild", "launcher", "ruthless", "flip"],
      choiceLabels: {
        en: { "all-wild": "Wilds only", ruthless: "Ruthless", flip: "Flip" },
        ja: {
          classic: "クラシック",
          "all-wild": "ワイルドのみ",
          launcher: "ランチャー",
          ruthless: "ルースレス",
          flip: "フリップ",
        },
      },
    },
  ),
  row(
    "computers",
    "number",
    ["Computers", "One to seven computer seats."],
    ["コンピューター", "1〜7人から選びます。"],
    {
      default: 3,
      range: { min: 1, max: 7, step: 1 },
    },
  ),
  row(
    "points",
    "choice",
    ["Match points", "One hand, or play to 200 or 500 points."],
    ["得点の目標", "1回だけ、または200点・500点まで対戦します。"],
    { default: "1", choices: ["1", "200", "500"] },
  ),
  row(
    "seed",
    "number",
    ["Seed", "The same setup reproduces the initial deal."],
    ["シード", "同じ設定で最初の配り方を再現できます。"],
    { default: 42, range: { min: 1, max: SEED_MOST, step: 1 } },
  ),
  row(
    "sound",
    "boolean",
    ["Card sounds", "Off by default; audio starts with a user action."],
    ["カードの音", "初期設定はオフです。画面を一度操作すると音が出るようになります。"],
    { default: false },
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row("cloth", "choice", ["Cloth", "The colour of the felt."], ["テーブルの色", "フェルトの色です。"], {
    default: "green",
    choices: ["green", "blue", "red", "black", "wood"],
    choiceLabels: {
      en: { green: "Green", blue: "Blue", red: "Red", black: "Black", wood: "Wood" },
      ja: { green: "緑", blue: "青", red: "赤", black: "黒", wood: "木目" },
    },
  }),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    { default: "auto", choices: ["auto", "light", "dark"] },
  ),
  row(
    "lang",
    "choice",
    ["Interface language", "Controls and spoken table information."],
    ["表示の言語", "ボタンの表示と、テーブルの読み上げに使います。"],
    { choices: ["en", "ja", "fr"] },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
  ),
];
const leftOut = {
  "table.players": "Private names belong to local attributes or host options, never shared links.",
  "mount.players": "Private names belong to host options.",
  "mount.strings": "Host word overrides belong to options.",
  "mount.theme": "Custom CSS-variable palettes belong to options; theme selects auto/light/dark.",
  "mount.computerMs": "Host computer delay belongs to options.",
  "mount.onMove": "Host callbacks belong to options; events use seat labels.",
};
function problem(settings) {
  return Number.isInteger(Number(settings.seed ?? 42)) &&
    Number(settings.seed ?? 42) >= 1 &&
    Number(settings.seed ?? 42) <= SEED_MOST
    ? null
    : "badSeed";
}
let mounted;
const page = globalThis.familyLanguage({
  id: "hitotsu",
  words,
  onChange: () => {
    docsLink();
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
const builder = familyEmbedBuilder({
  id: "hitotsu",
  packageName: "@johnmorrisdotca/hitotsu",
  major: VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/hitotsu/",
  title: "Hitotsu · colour-card table",
  titleJa: "ヒトツのテーブルの埋め込み",
  options,
  leftOut,
  groups: { table: { en: "The colour-card table", ja: "テーブルの設定" } },
  makers: {
    table: {
      names: "table",
      element: "table",
      tag: "hitotsu-table",
      embed: "embed/",
      required: ["computers", "seed", "size"],
      description: "makerTableSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) => Math.max(heights[key(settings)] ?? 0, 1200),
    },
  },
  code: ({ maker, format, settings }) => {
    if (problem(settings) !== null) return null;
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, { ...settings, lang: page.lang });
    return undefined;
  },
});
builder.validateCoverage({ table: HitotsuTableElement.observedAttributes, mount: HITOTSU_EMBED_OPTION_KEYS });
mounted = builder.mount({
  words,
  language: () => page,
  initial: { table: { computers: 3, seed: 42, size: "medium", lang: page.lang } },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    if (problem(settings) !== null) {
      note.textContent = say(problem(settings));
      return {
        destroy() {
          // An invalid preview has no element or observer to remove.
        },
      };
    }
    const table = globalThis.document.createElement("hitotsu-table");
    for (const [name, value] of attrs) table.setAttribute(name, value);
    const measure = () => {
      heights[key(settings)] = Math.ceil(table.getBoundingClientRect().height) + 250;
      mounted?.refreshCode();
    };
    table.addEventListener("hitotsu-load", measure);
    stage.append(table);
    const observer = new globalThis.ResizeObserver(measure);
    observer.observe(table);
    return {
      destroy() {
        observer.disconnect();
        table.remove();
      },
    };
  },
});

function docsLink() {
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", page.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink();
