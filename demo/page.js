// The Hitotsu demo: a table against the computers, set up with a few presses. The table is the package's own
// (`mountHitotsu`); this page chooses the rules and how many computers, gives it the family's cloth, and says
// everything in English or Japanese.

import { createCardSounds } from "./dist/card-sounds.js";
import {
  HITOTSU_CLASSIC,
  HITOTSU_DECK,
  HITOTSU_PARTY,
  hitotsuCardSvg,
  hitotsuStrings,
  mountHitotsu,
} from "./dist/index.js";

const $ = (id) => document.getElementById(id);

// The page's own words. The Japanese has not yet been read by a native reader: the page says so in Japanese only.
const WORDS = {
  en: {
    pageBuilder: "Build an embed",
    pitch: "Match the colour or number, and call Hitotsu! with one card left.",
    name: "Hitotsu is Japanese for “one”: the call you make with one card left.",
    nameLink: "About the name",
    pageDocs: "Docs",
    pageApi: "API",
    pageSetup: "Set up the table",
    pageRules: "Rules",
    pageClassic: "Classic",
    pageParty: "Party",
    pageComputers: "Computers",
    pageDeal: "Deal again",
    noteClassic: "Classic: seven cards, one hand. Match the colour or the number; draw cards may not be stacked.",
    noteParty: "Party: five cards, draw cards stacking on any draw card, jumping in, and sevens and zeros.",
    howAim: "Aim",
    howAimText: "Be the first with no cards left.",
    howTurn: "Your turn",
    howTurnText: "Play a card that matches the card in play by colour, number or sign. A wild goes on anything.",
    howDraw: "Nothing to play",
    howDrawText: "Take one card from the pile. If it can be played, you may play it at once.",
    howAction: "Action cards",
    howActionText:
      "Skip passes over the next player. Reverse turns the direction of play. Draw Two makes the next player take two cards and miss a turn.",
    howWild: "Wilds",
    howWildText:
      "A Wild lets you choose the colour. A Wild Draw Four also makes the next player take four cards, or challenge it.",
    howCall: "Calling Hitotsu!",
    howCallText: "Call when you play down to one card. If you forget and are caught, you take two cards.",
    howParty: "Party rules",
    howPartyText:
      "Draw cards may be stacked, the same card may be played out of turn, a 7 swaps two hands, and a 0 passes every hand on.",
    howEnd: "The end",
    howEndText:
      "The hand ends when a player has no cards. Over several hands, the winner scores the cards the others still hold.",
    pageDeck: "The deck",
    pageDeckNote:
      "108 cards in four colours. Each colour also has an element in its corners (火 土 木 水), so no card is told by colour alone.",
    foot: "Open source under the MIT licence. Nothing here is stored or sent anywhere.",
    pageSound: "Sound",
    pageSoundOn: "On",
    pageSoundOff: "Off",
    pageCopyLink: "Copy link to this deal",
    pageCopied: "Copied",
    pageCopyFailed: "Copy the address bar",
    pageUsingCli: "On the command line",
    pageCopy: "Copy",
    pageEmbed: "Put it in your page",
    pageEmbedNote: "Choose the rules and the look, then copy the code.",
    pageMode: "Mode",
    pageAllWild: "Wilds only",
    pageLauncher: "Launcher",
    pageCloth: "Cloth",
    clothGreen: "Green",
    clothBlue: "Blue",
    clothRed: "Red",
    clothBlack: "Black",
    clothWood: "Wood",
    pageSize: "Size",
    sizeSmall: "Small",
    sizeMedium: "Medium",
    sizeLarge: "Large",
  },
  ja: {
    pageBuilder: "埋め込みコードの作成",
    pitch: "色か数字をそろえて出し、手札が1枚になったら「ヒトツ！」と言います。",
    name: "「ヒトツ」は「一つ」。手札が1枚になったときに言う言葉です。",
    nameLink: "名前について",
    pageDocs: "ドキュメント",
    pageApi: "API",
    pageSetup: "テーブルの設定",
    pageRules: "ルール",
    pageClassic: "クラシック",
    pageParty: "パーティー",
    pageComputers: "コンピューター",
    pageDeal: "配り直す",
    noteClassic: "クラシック: 7枚で1回勝負。色か数字をそろえて出します。ドローカードは重ねられません。",
    noteParty: "パーティー: 5枚。どのドローカードも重ねて出せます。割り込みと、7と0の特別ルールもあります。",
    howAim: "目的",
    howAimText: "いちばん先に手札をなくした人の勝ちです。",
    howTurn: "自分の番",
    howTurnText: "場のカードと、色・数字・記号のどれかが同じカードを出します。ワイルドはいつでも出せます。",
    howDraw: "出せないとき",
    howDrawText: "山札から1枚引きます。引いたカードが出せるときは、すぐに出せます。",
    howAction: "記号のカード",
    howActionText:
      "スキップは次の人を飛ばし、リバースは回る向きを逆にします。ドローツーは、次の人が2枚引いて1回休みになります。",
    howWild: "ワイルド",
    howWildText: "ワイルドは、次の色を選べます。ワイルドドローフォーは、さらに次の人が4枚引くか、挑戦します。",
    howCall: "「ヒトツ！」",
    howCallText: "手札が残り1枚になるときに言います。言い忘れて見つかると、2枚引きます。",
    howParty: "パーティーのルール",
    howPartyText:
      "ドローカードを重ねられます。同じカードなら自分の番でなくても出せます。7を出すと手札を交換し、0を出すと全員の手札を順に回します。",
    howEnd: "終わり",
    howEndText:
      "だれかの手札がなくなると、その回は終わりです。何回か続けるときは、ほかの人に残ったカードが勝った人の点になります。",
    pageDeck: "カード",
    pageDeckNote: "4色108枚。四隅には色ごとの五行の漢字（火 土 木 水）もあるので、色だけで見分ける必要はありません。",
    foot: "MITライセンスのオープンソースです。ここでは何も保存せず、どこにも送りません。",
    pageSound: "音",
    pageSoundOn: "あり",
    pageSoundOff: "なし",
    pageCopyLink: "この配りのリンクをコピー",
    pageCopied: "コピーしました",
    pageCopyFailed: "アドレスバーからコピーしてください",
    pageUsingCli: "コマンドラインで",
    pageCopy: "コピー",
    pageEmbed: "自分のページに入れる",
    pageEmbedNote: "ルールと見た目を選ぶと、コードをコピーできます。",
    pageMode: "モード",
    pageAllWild: "ワイルドのみ",
    pageLauncher: "ランチャー",
    pageCloth: "テーブルの色",
    clothGreen: "緑",
    clothBlue: "青",
    clothRed: "赤",
    clothBlack: "黒",
    clothWood: "木目",
    pageSize: "大きさ",
    sizeSmall: "小",
    sizeMedium: "中",
    sizeLarge: "大",
  },
};

const asked = new URLSearchParams(location.search);
const seatCounts = [1, 3, 5, 7];
let mode = asked.get("rules") === "party" ? "party" : "classic";
let computers = seatCounts.includes(Number(asked.get("computers"))) ? Number(asked.get("computers")) : 3;
let seed =
  /^\d{1,10}$/.test(asked.get("seed") ?? "") &&
  Number(asked.get("seed")) >= 1 &&
  Number(asked.get("seed")) <= 2147483647
    ? Number(asked.get("seed"))
    : undefined;
let table = null;
// The sounds are the package's own, off until the Sound switch says On.
const sounds = createCardSounds({ muted: true });

const language = globalThis.familyLanguage({
  id: "hitotsu",
  words: WORDS,
  onChange: () => {
    // The same deal, in the other language.
    seed = table.game().seed;
    mount();
    note();
    using();
  },
});

const chosen = () => {
  const words = hitotsuStrings(language.lang === "ja" ? "ja" : "en");
  return {
    rules: mode === "party" ? HITOTSU_PARTY : HITOTSU_CLASSIC,
    players: [words.you, ...Array.from({ length: computers }, (_, at) => words.computer(at + 1))],
  };
};

// The table wears the family's cloth and the page's own colours, by reference, so a cloth chosen in the header changes it at once.
const THEME = {
  "--ht-surface": "var(--surface)",
  "--ht-ink": "var(--ink)",
  "--ht-muted": "var(--muted)",
  "--ht-rule": "var(--rule)",
  "--ht-felt": "var(--felt)",
  "--ht-felt-deep": "var(--felt-deep)",
  "--ht-felt-ink": "var(--felt-ink)",
  "--ht-accent": "var(--accent)",
  "--ht-playable": "var(--gold)",
};

function mount() {
  table?.destroy();
  table = mountHitotsu($("table"), {
    ...chosen(),
    seed,
    language: language.lang === "ja" ? "ja" : "en",
    sound: sounds,
    theme: THEME,
    computerMs: window.hitotsuDelay ?? undefined,
    onMove: using,
  });
  seed = undefined;
  using();
}

function note() {
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", language.lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
  $("rules-note").textContent = language.word(mode === "party" ? "noteParty" : "noteClassic");
}

function press(group, attribute, value) {
  for (const button of $(group).children)
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === String(value)));
}

for (const button of $("rules").children) {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    press("rules", "mode", mode);
    note();
    table.restart(chosen());
    using();
  });
}
for (const button of $("counts").children) {
  button.addEventListener("click", () => {
    computers = Number(button.dataset.count);
    press("counts", "count", computers);
    table.restart(chosen());
    using();
  });
}
$("deal").addEventListener("click", () => {
  table.restart(chosen());
  using();
});

for (const button of $("sound").children) {
  button.addEventListener("click", () => {
    const on = button.dataset.sound === "on";
    sounds.setMuted(!on);
    press("sound", "sound", on ? "on" : "off");
    if (on) sounds.play("deal");
  });
}

/** Put text on the clipboard and say so on the button for a moment. */
async function copy(button, text, label) {
  let said = language.word("pageCopied");
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    said = language.word("pageCopyFailed");
  }
  button.textContent = said;
  button.dataset.said = "true";
  setTimeout(() => {
    button.textContent = language.word(label);
    delete button.dataset.said;
  }, 1500);
}

/** The address of this deal: the rules, the computers and the seed, and the language if it was asked for. */
function dealLink() {
  const link = new URL(location.href);
  link.search = "";
  link.searchParams.set("rules", mode);
  link.searchParams.set("computers", String(computers));
  link.searchParams.set("seed", String(table.game().seed));
  if (language.asked !== null) link.searchParams.set("lang", language.asked);
  return link.href;
}
$("share").addEventListener("click", () => copy($("share"), dealLink(), "pageCopyLink"));

/** The deal on the screen, as the command line makes it. */
function using() {
  $("using-cli").textContent =
    `npx @johnmorrisdotca/hitotsu deal --seed ${table.game().seed} --players ${computers + 1} --rules ${mode}`;
}
$("copy-cli").addEventListener("click", () => copy($("copy-cli"), $("using-cli").textContent, "pageCopy"));

const shown = HITOTSU_DECK.filter((card) => card.endsWith("0"));
$("deck-cards").innerHTML = [...shown, null].map((card) => hitotsuCardSvg(card, { width: 100 })).join("");

press("rules", "mode", mode);
press("counts", "count", computers);
mount();
note();
document.documentElement.dataset.ready = "true";
