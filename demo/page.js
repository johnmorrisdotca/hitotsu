// The Hitotsu demo: a table against the computers, set up with a few presses. The table is the package's own
// (`mountHitotsu`); this page chooses the rules and how many computers, gives it the family's cloth, and says
// everything in English or Japanese.

import { createCardSounds } from "./dist/card-sounds.js";
import {
  HITOTSU_ALL_WILD_DECK,
  HITOTSU_CLASSIC,
  HITOTSU_DECK,
  HITOTSU_FLIP_DECK,
  HITOTSU_MODES,
  HITOTSU_PARTY,
  HITOTSU_RUTHLESS_DECK,
  hitotsuCardSvg,
  hitotsuOtherSide,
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
    pageCards: "The cards",
    pageRuthless: "Ruthless",
    pageFlip: "Flip",
    noteWild: "Every card is wild. Choose a colour on each play.",
    noteLauncher: "The launcher fires a random number of cards on each draw.",
    noteRuthless: "Draw until you can play. Stack equal or larger draws. At 25 cards you’re out.",
    noteFlip: "A Flip turns every hand and both piles over. The dark side has stronger draws.",
    noteFive: "Five cards and jumping in.",
    noteSeven: "Seven cards.",
    ruleStack: "Any draw on any",
    stackNote: "Stack any draw on any.",
    stackFlip: "Stack draws with a fixed count. Wild Draw Colour cannot start or join a stack.",
    swapNote: "A 7 swaps hands.",
    ruleSeven: "Sevens and zeros",
    ruleZero: "Zeros",
    ruleFour: "Wild Draw Four",
    ruleDraw: "Draw one",
    deckWild: "112 wild cards.",
    deckRuthless: "168 cards. Discard All clears a colour, and wild draws reach ten.",
    deckFlip: "112 cards, each with a light and a dark side. The stock shows the other side.",
    howRuthless:
      "Draw until you can play, then play that card. A 7 swaps hands and a 0 passes hands on. Discard All sheds a colour. Skip Everyone gives you another turn. Stack draws of equal or greater size. Wild Reverse Draw Four turns play round first. Colour Roulette makes the next player draw to the colour you choose. At 25 cards you’re out. The last player left wins.",
    howFlip:
      "Start on the light side with Draw One and Wild Draw Two. A Flip turns the hands and both piles over. Follow the newly exposed card. On the dark side, Draw Five replaces Draw One, and Skip Everyone gives you another turn. Wild Draw Colour makes the next player draw until they find the chosen colour. Either wild draw can be challenged.",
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
    pageCards: "カード",
    pageRuthless: "ルースレス",
    pageFlip: "フリップ",
    noteWild: "すべてワイルドです。出すたびに色を選びます。",
    noteLauncher: "引くたびにランチャーからランダムな枚数のカードが飛び出します。",
    noteRuthless: "出せるまで引きます。同じ枚数以上のドローカードを重ねられます。手札が25枚になると脱落です。",
    noteFlip: "フリップで全員の手札と両方の山を裏返します。暗い面では引く枚数が増えます。",
    noteFive: "5枚。割り込みあり。",
    noteSeven: "7枚。",
    ruleStack: "どのドローカードも重ねられる",
    stackNote: "どのドローカードも重ねられます。",
    stackFlip:
      "引く枚数が決まっているドローカードは重ねられます。ワイルドドローカラーは重ねられず、その上にも重ねられません。",
    swapNote: "7で手札を交換します。",
    ruleSeven: "7と0の特別ルール",
    ruleZero: "0の特別ルール",
    ruleFour: "ワイルドドローフォー",
    ruleDraw: "1枚引く",
    deckWild: "ワイルド112枚。",
    deckRuthless: "168枚。同じ色を全部出せるカードや、10枚引かせるワイルドがあります。",
    deckFlip: "112枚。明るい面と暗い面があります。山札では反対の面が見えます。",
    howRuthless:
      "出せるカードが来るまで引き、そのカードをすぐに出します。7で手札を交換し、0で全員の手札を回します。同じ色を全部出せるカードもあります。全員スキップを出すと、もう一度自分の番です。同じ枚数以上のドローカードを重ねられます。ワイルドリバースドロー4は、先に回る向きを逆にします。色ルーレットでは、次の人は指定の色が出るまで引きます。手札が25枚になると脱落し、最後に残った人が勝ちです。",
    howFlip:
      "明るい面から始めます。ドロー1とワイルドドロー2があります。フリップで全員の手札と両方の山を裏返し、新しく見えたカードに合わせます。暗い面では、ドロー1の代わりにドロー5があります。全員スキップを出すと、もう一度自分の番です。ワイルドドローカラーでは、次の人は指定の色が出るまで引きます。どちらの面でもワイルドドローに挑戦できます。",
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
const decks = {
  classic: HITOTSU_DECK,
  "all-wild": HITOTSU_ALL_WILD_DECK,
  launcher: HITOTSU_DECK,
  ruthless: HITOTSU_RUTHLESS_DECK,
  flip: HITOTSU_FLIP_DECK,
};
let deck = HITOTSU_MODES.includes(asked.get("mode")) ? asked.get("mode") : "classic";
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
    rules: { ...(mode === "party" ? HITOTSU_PARTY : HITOTSU_CLASSIC), mode: deck },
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
  const party = mode === "party";
  const notes = { "all-wild": "noteWild", launcher: "noteLauncher", ruthless: "noteRuthless", flip: "noteFlip" };
  const rules = $("rules-note");
  rules.textContent = language.word(party ? "noteParty" : "noteClassic");
  if (deck !== "classic") {
    rules.textContent = [party ? "noteFive" : "noteSeven", notes[deck]].map((key) => language.word(key)).join(" ");
    const moot = {
      "all-wild": party ? ["ruleSeven"] : [],
      launcher: party ? ["ruleStack"] : ["ruleDraw"],
      ruthless: party ? ["ruleStack", "ruleSeven", "ruleFour"] : ["ruleDraw", "ruleFour"],
      flip: party ? ["ruleZero", "ruleFour"] : ["ruleFour"],
    };
    if (party && deck === "all-wild") rules.append(" ", language.word("stackNote"));
    if (party && deck === "flip") rules.append(" ", language.word("stackFlip"));
    if (party && deck === "flip") rules.append(" ", language.word("swapNote"));
    for (const key of moot[deck]) {
      const label = document.createElement("span");
      label.setAttribute("aria-disabled", "true");
      label.dataset.rule = key;
      label.textContent = language.word(key);
      rules.append(" ", label);
    }
  }
  const names = { "all-wild": "deckWild", ruthless: "deckRuthless", flip: "deckFlip" };
  $("deck-note").textContent = language.word(names[deck] ?? "pageDeckNote");
}

function press(group, attribute, value) {
  for (const button of $(group).children)
    button.setAttribute("aria-pressed", String(button.dataset[attribute] === String(value)));
}

function showDeck() {
  const cards = decks[deck];
  const faces = deck === "flip" ? [...cards, ...cards.map(hitotsuOtherSide)] : [...cards, null];
  const shown = faces.filter((card) => card === null || card[2] === "0");
  $("deck-cards").innerHTML = shown.map((card) => hitotsuCardSvg(card, { width: 100 })).join("");
}

for (const button of $("cards").children) {
  button.addEventListener("click", () => {
    deck = button.dataset.value;
    press("cards", "value", deck);
    note();
    showDeck();
    table.restart(chosen());
    using();
  });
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
  if (deck !== "classic") link.searchParams.set("mode", deck);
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
  if (deck !== "classic") $("using-cli").textContent += ` --mode ${deck}`;
}
$("copy-cli").addEventListener("click", () => copy($("copy-cli"), $("using-cli").textContent, "pageCopy"));

showDeck();
press("cards", "value", deck);

press("rules", "mode", mode);
press("counts", "count", computers);
mount();
note();
document.documentElement.dataset.ready = "true";
