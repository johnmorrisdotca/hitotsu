---
title: Integration recipes / 組み込みの使用例
section: how-to
order: 8
description: Use the table, the rules, and saved games in your project. / テーブルやルール、ゲームの保存をプロジェクトで使います。
---

## A table with a script / スクリプトでテーブルを置く

```html
<div id="table"></div>
<script type="module">
  import { HITOTSU_PARTY, mountHitotsu } from "@johnmorrisdotca/hitotsu";

  mountHitotsu(document.getElementById("table"), {
    players: ["You", "Aki", "Ben", "Cy"],   // seat 0 is you, the rest computers
    rules: HITOTSU_PARTY,
    sound: true,
    onMove: (game) => console.log(game.news),
  });
</script>
```

## Just the rules / ルールだけ使う

```ts
import { HITOTSU_PARTY, hitotsuComputer, hitotsuMoves, hitotsuWinners, playHitotsu, startHitotsu } from "@johnmorrisdotca/hitotsu";

let game = startHitotsu(1, ["Ann", "Ben", "Cy"], 42, HITOTSU_PARTY)!; // one hand, seed 42
hitotsuMoves(game);                  // every legal move for the player to move
game = playHitotsu(game, { draw: true })!;   // null for a move the rules refuse
while (game.phase === "playing") game = playHitotsu(game, hitotsuComputer(game))!;
hitotsuWinners(game);                // [1]
```

## Listening to every move / 手を打つたびに通知を受け取る

Every move is announced as a `hitotsu-move` event carrying a copy of the game with generic seat labels in `detail`, so a page can keep a log, show a score of its own or send the game to a server.

手を打つたびに `hitotsu-move` イベントが発生します。`detail` に共通の席ラベルを使ったゲームのコピーが入るので、ページ側で記録を残したり、独自の得点を表示したり、サーバーにゲームを送ったりできます。

```html
<hitotsu-table id="table" rules="classic" computers="2"></hitotsu-table>
<ol id="log"></ol>
<script type="module">
  import "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js";

  document.getElementById("table").addEventListener("hitotsu-move", (event) => {
    const item = document.createElement("li");
    item.textContent = JSON.stringify(event.detail.news);   // what just happened, as data
    document.getElementById("log").append(item);
  });
</script>
```

## A thousand games, in a loop / ループで千回対戦する

For a bot, a balance check or research, play a lot of hands: each is a seed, and any one of them can be replayed. Here, 200 hands of four computers on the classic rules.

ボットのための対戦や、バランスの確認、研究には、多くの回戦をまとめて進められます。回戦ごとにシードがあり、どの回戦も再現できます。ここではコンピューター4人がクラシックルールで200回戦を遊びます。

```ts
import { HITOTSU_CLASSIC, hitotsuComputer, hitotsuWinners, playHitotsu, startHitotsu } from "@johnmorrisdotca/hitotsu";

const wins = [0, 0, 0, 0];
for (let seed = 1; seed <= 200; seed += 1) {
  let game = startHitotsu(1, ["a", "b", "c", "d"], seed, HITOTSU_CLASSIC)!;
  while (game.phase === "playing") game = playHitotsu(game, hitotsuComputer(game))!;
  for (const seat of hitotsuWinners(game)) wins[seat]! += 1;
}
console.log("hands won by seat:", wins);
```

```text
hands won by seat: [ 58, 51, 55, 36 ]
```

## The house rules, as options / オプションでハウスルールを選ぶ

The two ready-made sets are `HITOTSU_CLASSIC` and `HITOTSU_PARTY`; any mix is an object. `startHitotsu` is `null` for a table outside the limits.

用意されているルールは `HITOTSU_CLASSIC` と `HITOTSU_PARTY` です。設定を組み合わせてオブジェクトで渡せます。テーブルが設定範囲を外れていると `startHitotsu` は `null` を返します。

```ts
import { HITOTSU_CLASSIC, HITOTSU_PARTY, startHitotsu } from "@johnmorrisdotca/hitotsu";

console.log(HITOTSU_CLASSIC);
const mine = { ...HITOTSU_CLASSIC, stacking: "same" as const, drawToMatch: true };   // stack the same card, and draw until you can play
const game = startHitotsu(200, ["Ann", "Ben"], 7, mine)!;
console.log(game.options.stacking, game.options.drawToMatch, game.hands.map((hand) => hand.length), HITOTSU_PARTY.deal);
console.log(startHitotsu(1, ["only one"], 1), startHitotsu(7, ["Ann", "Ben"], 1));   // outside the limits: null
```

```text
{
  stacking: 'off',
  jumpIn: false,
  sevenZero: false,
  drawToMatch: false,
  wildFour: 'challenge',
  deal: 7,
  finishOnNumber: false,
  mode: 'classic'
}
same true [ 7, 7 ] 5
null null
```

## Keep a game as one line of text / ゲームを1行のテキストに保存する

A game is its set-up, a seed and its moves. Reading it back plays every move through the rules again, so a saved game can never hold a position the rules would not reach, and one changed by hand is `null`.

ゲームは設定、シード、手順で表します。読み込むときにすべての手をルールどおりに再現するので、ルール上あり得ない局面は保存データに入らず、手で書き換えたデータは `null` になります。

```ts
import { HITOTSU_PARTY, decodeHitotsu, encodeHitotsu, hitotsuComputer, playHitotsu, startHitotsu } from "@johnmorrisdotca/hitotsu";

let game = startHitotsu(1, ["Ann", "Ben", "Cy"], 42, HITOTSU_PARTY)!;
for (let move = 0; move < 5; move += 1) game = playHitotsu(game, hitotsuComputer(game))!;

const kept = encodeHitotsu(game);
console.log(kept.length, "characters;", decodeHitotsu(kept)?.moves.length, "moves read back");
console.log(decodeHitotsu(kept.replace('"seed":42', '"seed":43')));    // a changed seed no longer makes these moves: null
```

```text
323 characters; 5 moves read back
null
```

## A table for several devices / 複数の端末で遊ぶテーブル

On a server, a game for friends each on their own phone needs three checks: the set-up the host sent, a move a player sent, and whose turn it is. `readTableSetUp` takes jumping in off, because a race between two phones is one no server can referee fairly.

友達がそれぞれのスマートフォンで遊ぶとき、サーバーではホストから届いた設定、プレイヤーから届いた手、誰の番かの3つを確かめます。2台の端末のどちらが早かったかをサーバーで公平に判定できないため、`readTableSetUp` で割り込みを無効にします。

```ts
import { HITOTSU_PARTY, readTableMove, readTableSetUp, startTable, tableToPlay } from "@johnmorrisdotca/hitotsu";

const setUp = readTableSetUp({ seed: 5, options: HITOTSU_PARTY });   // what arrived over the wire, checked
console.log(setUp?.options.jumpIn);                                  // false: taken off, though the party rules have it on
const game = startTable(1, 3, setUp)!;                               // a game for three seats
console.log(game.phase, tableToPlay(game));                          // whose seat is to move
console.log(readTableMove({ draw: true }), readTableMove({ jump: "R50", seat: 1 }), readTableMove("junk"));
```

```text
false
playing 0
{ draw: true } null null
```

## A card as a picture, in words / カードの絵と読み上げ

The deck is drawn once, as shapes, and every drawing of it (the SVG here, the table, React's `HitotsuCardImage`) comes from those. Each colour carries its element in the corners, so no card is told by colour alone. `hitotsuWords` names a card for a screen reader.

デッキの形は一か所で定義し、ここで使う SVG、テーブル、React の `HitotsuCardImage` はすべてその形から描きます。色ごとの五行の文字が隅にあり、色だけに頼らず見分けられます。`hitotsuWords` はスクリーンリーダーで読み上げるカードの名前を返します。

```ts
import { hitotsuCardSvg, hitotsuWords } from "@johnmorrisdotca/hitotsu";

console.log(hitotsuWords("R50", "en"), "|", hitotsuWords("R50", "ja"), "|", hitotsuWords("GD0", "en"));
const svg = hitotsuCardSvg("R50", { width: 80 });
console.log(svg.startsWith("<svg"), svg.includes('width="80"'));
```

```text
red five | 赤の5 | green draw two
true true
```

## Card sounds, off until asked / 必要なときだけカードの音を鳴らす

`sound: true` plays a card dealt, a card played and the deck shuffled, from real recordings fetched when the first one plays. For your own control, `createCardSounds` gives a sound you can mute and set the volume of.

`sound: true` を指定すると、カードを配る音、出す音、デッキをシャッフルする音が鳴ります。実際の録音は最初に音を鳴らすときに読み込みます。自分で音を調整する場合は、`createCardSounds` で消音や音量の設定ができる効果音を作れます。

```ts no-run
import { createCardSounds } from "@johnmorrisdotca/hitotsu/card-sounds";
import { mountHitotsu } from "@johnmorrisdotca/hitotsu";

const sound = createCardSounds({ muted: true, volume: 0.5 });
mountHitotsu(document.querySelector<HTMLElement>("#table")!, { sound });
document.querySelector("#unmute")!.addEventListener("click", () => sound.setMuted(false));   // a browser lets a page make sound only after a touch
```
