<p align="center"><a href="https://johnmorrisdotca.github.io/hitotsu/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/thumbnail.png" alt="Hitotsu: a hand of seven cards from its own deck, fanned: a seven, skip, reverse, draw two, a nine, a wild and a wild draw four." width="1200"></picture></a></p>

<h1 align="center">Hitotsu <sub>一つ</sub> — Colour-card shedding game for two to eight</h1>

<p align="center"><strong>The colour-card game, with the house rules people actually play.</strong><br>
Match the colour or the number, and call Hitotsu with one card left. Two to eight players, a computer for any seat, a table for several devices, and a deck of its own.</p>

<p align="center" lang="ja"><strong>ふだん遊ばれているハウスルールで楽しめる、色を合わせるカードゲームです。</strong><br>色か数字を合わせ、手札が1枚になったら「ヒトツ！」と言います。2〜8人で遊べて、どの席にもコンピューターを置けます。複数の端末で遊べるテーブルと、専用のデッキもあります。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/hitotsu/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/hitotsu/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hitotsu"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/hitotsu?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/hitotsu/docs/api/main/index.html"><img alt="17.4 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-17.4%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hitotsu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/hitotsu/"><strong>Play a hand →</strong></a> · <a href="https://johnmorrisdotca.github.io/hitotsu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/hitotsu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/hitotsu/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English, a few turns into a classic game for four: the page header with Docs, API and Build an embed links, the language button and the Menu, the choices of rules, computers and sound as rows of buttons, the seats along the top (You outlined because it is your turn, and three computers), the stock face down and a card in play on the green felt, and your hand with the cards that may be played glowing" width="600">
</picture>
<br><em>The demo on a desk: a classic game for four, three turns in.</em>
<br><em>パソコンでのデモです。4人のクラシックルールで、3手進んだところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese, in party mode: the four seats, the stock and a red draw two in play on the green felt, the status line in Japanese, and a hand of three cards with the wild draw four glowing, and the four colours to choose from under it" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでは、日本語で、端末のライト・ダーク設定に合わせて表示します。</em>
</td>
</tr>
</table>


*Hitotsu* means "one" in Japanese: the call a player makes with one card
left. It began as the colour-card game on [Itsutsu](https://itsutsu.com/games/hitotsu),
a site for board and table games, which uses this package for its rules, its
computer player, its tables on several devices and its cards.

*Hitotsu* は日本語の「一つ」で、手札が1枚になったときの掛け声です。もともとは、ボードゲームやテーブルゲームを遊べるサイト [Itsutsu](https://itsutsu.com/games/hitotsu) の色を合わせるカードゲームとして始まりました。同サイトではルール、コンピューター、複数の端末で遊ぶテーブル、カードにこのパッケージを使っています。

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/hitotsu    # or pnpm add, or yarn add
```

```ts no-run
import { HITOTSU_PARTY, mountHitotsu } from "@johnmorrisdotca/hitotsu";

mountHitotsu(document.getElementById("table")!, { rules: HITOTSU_PARTY });
```

That is a whole table: you and three computers, with the party rules. Or with
no script of your own:

これだけで、自分とコンピューター3人がパーティールールで遊べるテーブルができます。自分でスクリプトを書かずに置くこともできます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js"></script>
<hitotsu-table rules="party" computers="3"></hitotsu-table>
```

## Who it is for / こんな方に

- **Anybody putting a card game on a page.** The rules, the deal, the turn
  order, the scoring and a computer player are done, and so is a table to play
  it at. You can take all of it, or only the rules and draw your own.

  **ページにカードゲームを載せたい方。** ルール、カードの配り方、順番、得点、コンピューター、遊ぶためのテーブルまでそろっています。すべて使うことも、ルールだけを使って画面を自分で作ることもできます。
- **Games sites and apps.** A table for several devices checks what arrives
  over the wire, and a saved game cannot hold a position the rules would not
  reach.

  **ゲームサイトやアプリ。** 複数の端末で遊ぶテーブルは、通信で受け取ったデータを確かめます。ルール上あり得ない局面は保存データに入りません。
- **Bots and research.** Pure functions over plain data: play a thousand games
  in a loop, and replay any one from its seed.

  **ボットや研究。** 単純なデータを純粋関数で扱います。ループで千回対戦し、どのゲームもシードから再現できます。
- **Teaching.** The rules are a few hundred lines you can read, with their
  tests beside them.

  **授業や学習。** ルールは数百行で読めます。テストも同じ場所にあります。

## Features / 特長

See [Game features](docs/guides/game-features.md) for the deck, house rules, computer player and tables on several devices.

デッキ、ハウスルール、コンピューター、複数の端末で遊ぶテーブルについては、[ゲームの特長](docs/guides/game-features.md)をご覧ください。

### What's in it / 画面で見る

Each picture is the real table, drawn by the package and taken from [the demo](https://johnmorrisdotca.github.io/hitotsu/) with `pnpm screenshots:readme`, in light and dark.

どの画像も、パッケージが描いた実際のテーブルです。[デモ](https://johnmorrisdotca.github.io/hitotsu/)から `pnpm screenshots:readme` でライトとダークの両方を撮っています。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/table-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/table-desk-light.webp" alt="A table of four on a desk after three turns of a classic game: the seats along the top (You, Computer 1, 2 and 3, with their card counts and points, and You outlined because it is your turn), the draw stock face down and a green four in play on a dark green felt, the line Your turn. Play green, the same number or symbol, or a wild, and your hand of four cards with the playable ones glowing" width="400">
</picture>
<br><em><strong>The table.</strong> The seats, the stock and the pile, and your hand with the cards you may play glowing.</em>
<br><em><strong>テーブル。</strong> 各席、山札、捨て札の山が並び、手札のうち出せるカードが光ります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/eight-players-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/eight-players-desk-light.webp" alt="The largest table on a desk: eight seats at the top, seven in a row and Computer 7 below (You and Computer 1 to 7, each with seven cards and 0 points), the draw stock and a yellow four in play on the green felt, the line Your turn. Play yellow, the same number or symbol, or a wild, and a hand of seven cards with three glowing" width="400">
</picture>
<br><em><strong>Up to eight players.</strong> You and seven computers; the seats wrap on a narrow screen.</em>
<br><em><strong>最大8人。</strong> 自分とコンピューター7人で遊べます。画面が狭いときは席が次の行に並びます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/party-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/party-phone-light.webp" alt="Party mode on a phone, a table of six: the seats in three rows of two, the draw stock with 77 cards left and a yellow four in play, the status line Your turn, a hand of five cards with the wild draw four glowing, and four round buttons to choose the colour: red, yellow, green and blue" width="240">
</picture>
<br><em><strong>Party mode.</strong> Stacking draw cards, jumping in, and sevens and zeros; a wild asks for its colour.</em>
<br><em><strong>パーティーモード。</strong> ドローカードの重ね出し、割り込み、7と0の手札移動が使えます。ワイルドを出すと色を選びます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/deck-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/deck-desk-light.webp" alt="The whole deck of 108 cards in rows: zero to nine, skip, reverse and draw two in red, yellow, green and blue, each with an element character in the corners (火 fire on red, 土 earth on yellow, 木 wood on green, 水 water on blue), then the wilds with 五 and the wild draw fours, and the dark back of a card with the circle of four colours and 一つ" width="400">
</picture>
<br><em><strong>The deck.</strong> Four colours with an element in the corners, so no card is told by colour alone, and the wilds.</em>
<br><em><strong>デッキ。</strong> 4色のカードは隅に五行の漢字があるので、色だけに頼らず見分けられます。ほかにワイルドがあります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" colspan="2">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/set-up-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/set-up-desk-light.webp" alt="The demo's choices on a desk: the rules (Classic chosen, Party), the number of computers (1, 3 chosen, 5, 7), the Sound switch (Off chosen, On), the Deal again button, and the line Classic: seven cards, one hand; match the colour or the number; draw cards may not be stacked" width="400">
</picture>
<br><em><strong>The options.</strong> Classic or party rules, one to seven computers, and sound.</em>
<br><em><strong>設定。</strong> クラシックかパーティーのルール、コンピューター1〜7人、効果音を選べます。</em>
</td>
</tr>
</table>

## Use it in your project / プロジェクトで使う

### Install under another name / 別名でインストール

```sh
npm install card-game@npm:@johnmorrisdotca/hitotsu
```

```ts no-check
import { startHitotsu } from "card-game";
console.log(startHitotsu);
```

### Install / インストール

```sh
npm install @johnmorrisdotca/hitotsu
# or: pnpm add @johnmorrisdotca/hitotsu
# or: yarn add @johnmorrisdotca/hitotsu
```

Every version is also a GitHub release with the built package attached, if you
would rather install that file by its address.

どのバージョンもビルド済みのパッケージを添えて GitHub のリリースに載せているので、そのファイルのアドレスを指定してインストールすることもできます。

ES modules with TypeScript types. The core and the table have no
dependencies; the React components need React 18 or later. A page with no
bundler loads the tag from a CDN (`@1` is the major version).

TypeScript の型が付いた ES モジュールです。コアとテーブルに依存関係はなく、React コンポーネントには React 18 以降が必要です。バンドラーを使わないページでは、CDN からタグを読み込めます（`@1` はメジャーバージョンです）。

[Build an embed](https://johnmorrisdotca.github.io/hitotsu/builder.html) with a live
preview and code for a custom element, iframe, module, React, Vue, Svelte, Angular
or a plain HTML block. [The embed guide](docs/embeds.md) covers host options,
compatible match sizes and frame messages.

[埋め込みコードの作成](https://johnmorrisdotca.github.io/hitotsu/builder.html)ページでは、その場でプレビューしながら、カスタム要素、iframe、モジュール、React、Vue、Svelte、Angular、または素の HTML のコードを取得できます。[埋め込みガイド](docs/embeds.md)では、埋め込み先の設定、対応する試合の長さ、フレーム間のメッセージを説明します。

### As a tag / タグで使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js"></script>

<hitotsu-table rules="party" computers="5" sound></hitotsu-table>
<hitotsu-table lang="ja" players="あなた,アキ,ベン"></hitotsu-table>
```

| Attribute / 属性 | What it does / 役割 |
| --- | --- |
| `rules` | `classic` (the default) or `party`<br>`classic`（既定）か `party` |
| `mode` | `classic` (the default), `all-wild`, `launcher`, `ruthless` or `flip`<br>`classic`（既定）、`all-wild`（ワイルドのみ）、`launcher`（ランチャー）、`ruthless`（ルースレス）、`flip`（フリップ） |
| `computers` | how many computers sit with you, 1 to 7<br>一緒に遊ぶコンピューターの数。1〜7人 |
| `players` | the names at the table, comma-separated, seat 0 first (yours); two to eight of them<br>各席の名前をカンマで区切り、自分の席（席0）から順に2〜8人分 |
| `size` | display `small`, `medium` or `large`; numeric `1`, `200`, `500` remain match-point aliases<br>表示サイズは `small`、`medium`、`large`。数値の `1`、`200`、`500` は引き続き試合の目標点の指定にも使えます |
| `points` | `1` for a single hand (default), or `200` / `500`; overrides numeric `size`<br>1回勝負なら `1`（既定）、得点制なら `200` か `500`。数値の `size` より優先します |
| `theme` | `auto` (default), `light` or `dark`<br>`auto`（既定）、`light`、`dark` のいずれか |
| `cloth` | the felt's cloth: `green` (unless said), `blue`, `red`, `black` or `wood`, the family's five; changed in place, keeping the game<br>テーブルの色はシリーズ共通の5種類で、`green`（指定がない場合）、`blue`、`red`、`black`、`wood`。ゲームを続けたまま切り替えられます |
| `width` | display width in pixels, fitting a narrower host<br>ピクセル単位の表示幅。埋め込み先が狭ければその幅に収まります |
| `label` | an optional spoken label for the table<br>テーブルを読み上げるときのラベル。省略できます |
| `seed` | the number the deals are shuffled from; a fresh one if not given<br>配るカードをシャッフルするための数値。省略すると新しいシードを使います |
| `lang` | `ja` for Japanese, `fr` for French; the page's language unless said<br>日本語なら `ja`、フランス語なら `fr`。指定がなければページの言語 |
| `sound` | card sounds, when present (`sound="off"` turns them off again)<br>属性を付けるとカードの効果音が鳴ります（`sound="off"` で再び無音にできます） |

Game-setting changes deal again; language, sound and appearance changes preserve play.
Attributes reflect as properties, and `options` accepts all native settings. Every
move is announced as a bubbling, composed `hitotsu-move` event carrying a JSON-safe
copy of the game with generic seat labels instead of player names in `detail`, and the element has a `game` property and
a `deal()` method. The script above is `@johnmorrisdotca/hitotsu/element/define`
(`@johnmorrisdotca/hitotsu/element-define` is the same file under its first name),
which registers the tag by being imported; `@johnmorrisdotca/hitotsu/element`
exports the same class and registers nothing until you call `defineHitotsuTable()`. Any framework that
passes unknown tags through will carry it; Vue needs to be told that tags
starting `hitotsu-` are custom elements (`isCustomElement`), and Angular needs
`CUSTOM_ELEMENTS_SCHEMA`.

ゲームの設定を変えると配り直し、言語、効果音、見た目を変えたときはプレイを続けられます。属性はプロパティに反映され、`options` はテーブルの設定をすべて受け付けます。手を打つたびに、バブルしてシャドウ DOM の外にも届く `hitotsu-move` イベントが発生します。`detail` には JSON にそのまま変換できるゲームのコピーが入り、プレイヤー名は共通の席ラベルに置き換わります。要素には `game` プロパティと `deal()` メソッドもあります。上のスクリプトで読み込んでいるのは `@johnmorrisdotca/hitotsu/element/define`（`@johnmorrisdotca/hitotsu/element-define` は同じファイルの以前の名前）で、インポートするとタグが登録されます。`@johnmorrisdotca/hitotsu/element` は同じクラスを公開し、`defineHitotsuTable()` を呼ぶまで登録しません。未知のタグをそのまま通すフレームワークなら使えます。Vue では `hitotsu-` で始まるタグをカスタム要素として指定し（`isCustomElement`）、Angular では `CUSTOM_ELEMENTS_SCHEMA` が必要です。

### In React / React で使う

```tsx
import { HITOTSU_CLASSIC } from "@johnmorrisdotca/hitotsu";
import { HitotsuCardImage, HitotsuTable } from "@johnmorrisdotca/hitotsu/react";

export function Table() {
  return <HitotsuTable rules={{ ...HITOTSU_CLASSIC, stacking: "any" }} size={500} />;
}

export const RedFive = () => <HitotsuCardImage card="R50" width={80} />;
```

`HitotsuTable` mounts in the browser after the first render, so server
rendering draws an empty box and nothing needs a provider.

`HitotsuTable` は最初の描画のあとにブラウザーでマウントします。サーバー側で描画すると空の枠が表示され、プロバイダーは不要です。

### In Vue / Vue で使う

Vue needs to be told that tags starting `hitotsu-` are custom elements, which is a compiler option; after that the tag is used as it is, and its event is a native one.

コンパイラーのオプションで、`hitotsu-` で始まるタグをカスタム要素として指定します。そのあとはタグをそのまま使い、イベントもネイティブのイベントとして扱えます。

```vue
<script setup>
import "@johnmorrisdotca/hitotsu/element/define";   // registers <hitotsu-table> by being imported

function moved(event) {
  console.log(event.detail.news);                   // what just happened, as data
}
</script>

<template>
  <hitotsu-table rules="party" computers="3" @hitotsu-move="moved"></hitotsu-table>
</template>
```

```js no-check
// vite.config.js: tell Vue that hitotsu-* tags are custom elements
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag.startsWith("hitotsu-") } } })] };
```

### In Svelte / Svelte で使う

Svelte passes unknown tags through, and `on:` listens to a custom event by its name.

未知のタグはそのまま通り、`on:` でカスタムイベントを名前で受け取れます。

```svelte
<script>
  import "@johnmorrisdotca/hitotsu/element/define";

  let news = "";
  const moved = (event) => { news = event.detail.news; };
</script>

<hitotsu-table rules="classic" computers="2" on:hitotsu-move={moved}></hitotsu-table>
<p>{JSON.stringify(news)}</p>
```

### In Angular / Angular で使う

Angular needs `CUSTOM_ELEMENTS_SCHEMA` for a tag it does not know.

未知のタグを使うには `CUSTOM_ELEMENTS_SCHEMA` が必要です。

```ts no-check
import { Component, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import "@johnmorrisdotca/hitotsu/element/define";

@Component({
  selector: "app-table",
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `<hitotsu-table rules="party" computers="3" (hitotsu-move)="moved($event)"></hitotsu-table>`,
})
export class TableComponent {
  moved(event: Event) { console.log((event as CustomEvent).detail.news); }
}
```

Each of these is taken from this page as it is written, built from the packed tarball in a project of its own, and played by a tap on the table in Chromium and WebKit, by `scripts/check-frameworks.mjs`, before a release names it.

これらの例は、リリースで紹介する前に `scripts/check-frameworks.mjs` で確かめます。このページに書いてあるとおりに取り出し、例ごとの別プロジェクトで配布用の tarball からビルドして、Chromium と WebKit でテーブルをタップして遊びます。

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript and JavaScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例も、コピーすればそのまま使えます。TypeScript と JavaScript の例は、ビルド済みのパッケージに対して CI で実行しています（`pnpm test:readme`）。推測で書いた例はなく、掲載している出力は実際に表示されるものです。

### A table in a page with no script of your own / 自分でスクリプトを書かずにテーブルを置く

Save this as a file and open it. The tag registers itself when its module is imported, deals a game of four with the party rules, and plays it: you, and three computers.

ファイルに保存して開いてください。モジュールをインポートするとタグが登録され、パーティールールで4人にカードを配ります。自分とコンピューター3人で遊べます。

```html
<!doctype html>
<meta charset="utf-8">
<title>Hitotsu</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js"></script>
<hitotsu-table rules="party" computers="3" seed="2026" sound></hitotsu-table>
```

### A table you configure from a script / スクリプトでテーブルを設定する

`mountHitotsu` takes an element and the choices, and gives back the game and a way to start again. Everything the table says can be replaced, and its colours are CSS variables.

`mountHitotsu` は要素と設定を受け取り、ゲームの状態と配り直す手段を返します。テーブルに出る文言はすべて置き換えられ、色は CSS 変数で設定できます。

```ts no-run
import { HITOTSU_PARTY, mountHitotsu } from "@johnmorrisdotca/hitotsu";

const table = mountHitotsu(document.querySelector<HTMLElement>("#table")!, {
  players: ["You", "Aki", "Ben", "Cy"],      // seat 0 is you, the rest are computers
  rules: HITOTSU_PARTY,
  size: 200,                                 // play to 200 points, not a single hand
  language: "ja",
  strings: { again: "もう一局" },             // one of the table's words, changed
  theme: { "--ht-felt": "#234" },            // the table's own colours
  onMove: (game) => console.log(game.phase, game.scores),
});
table.restart();                              // deal again with the same choices
table.destroy();                              // when the page lets it go
```

### Play a whole game in code / コードでゲームを最後まで進める

The rules are pure functions over plain data: a game goes in, a new one comes out, and `hitotsuComputer` is a move for whoever is to play. This is the game the command line plays for seed 42 with three players and the party rules.

ルールは単純なデータを扱う純粋関数です。ゲームの状態を渡すと新しい状態が返り、`hitotsuComputer` は今の番のプレイヤーの手を返します。コマンドラインでシード42、3人、パーティールールを指定したときと同じゲームです。

```ts
import { HITOTSU_PARTY, hitotsuComputer, hitotsuWinners, playHitotsu, startHitotsu } from "@johnmorrisdotca/hitotsu";

let game = startHitotsu(1, ["Ann", "Ben", "Cy"], 42, HITOTSU_PARTY)!;   // one hand
let moves = 0;
while (game.phase === "playing") {
  game = playHitotsu(game, hitotsuComputer(game))!;
  moves += 1;
}
console.log(moves, "moves; winners:", hitotsuWinners(game), "scores:", game.scores);
```

```text
28 moves; winners: [ 1 ] scores: [ 0, 71, 0 ]
```

### Deal, play and check from a terminal / 端末で配る・遊ぶ・確かめる

`hitotsu` deals a game, lets computers play it out and reads a saved game back through the rules. The same seed prints the same cards on every machine.

`hitotsu` でカードを配り、コンピューターに最後まで遊ばせ、保存データをルールどおりに再現できます。同じシードなら、どの端末でも同じカードが表示されます。

```sh
npx @johnmorrisdotca/hitotsu deal --seed 42 --players 2
npx @johnmorrisdotca/hitotsu play --seed 42 --players 3 --rules party
npx @johnmorrisdotca/hitotsu play --seed 42 --players 3 --rules party --saved > game.json
npx @johnmorrisdotca/hitotsu check game.json
```

```text
Seat 1: R3 R5 YD G0 G6 BD WF
Seat 2: R0 G2 B1 B2 B8 BS WF
On the pile: Y7
Hitotsu for 3, party rules, seed 42: 28 moves. Won by Seat 2.
Scores: 0 71 0
Hitotsu for 3, seed 42, 28 moves. Over: won by Seat 2.
```

## Guides / ガイド

| Guide / ガイド | What it covers / 内容 |
| --- | --- |
| [Getting started](docs/guides/getting-started.md) / [はじめに](docs/guides/ja/getting-started.md) | Install, deal and play one move.<br>インストールして、カードを配り、最初の手を打ちます。 |
| [House rules](docs/guides/house-rules.md) / [ハウスルール](docs/guides/ja/house-rules.md) | Presets and match lengths.<br>用意されているルールと試合の長さを選びます。 |
| [Computer player](docs/guides/computer-player.md) / [コンピューター](docs/guides/ja/computer-player.md) | Ask a computer for a move.<br>コンピューターの手を取得します。 |
| [Save and restore](docs/guides/save-and-restore.md) / [保存と再開](docs/guides/ja/save-and-restore.md) | Replay a saved game.<br>保存データからゲームを再現します。 |
| [Mount and embed](docs/guides/mount-and-embed.md) / [表示と埋め込み](docs/guides/ja/mount-and-embed.md) | Put a playable table on a page.<br>ページに遊べるテーブルを置きます。 |
| [Shared tables](docs/guides/shared-tables.md) / [共有テーブル](docs/guides/ja/shared-tables.md) | Connect players on several devices.<br>複数の端末から対戦できるようにします。 |
| [Engine and state](docs/guides/engine-and-state.md) / [エンジンと状態](docs/guides/ja/engine-and-state.md) | Card IDs, seeded shuffling and scoring.<br>カード ID、シードによるシャッフル、得点の仕組みを説明します。 |
| [Cards and sounds](docs/guides/cards-and-sounds.md) / [カードと効果音](docs/guides/ja/cards-and-sounds.md) | Draw and name cards and load sound.<br>カードの描画と名前、効果音の読み込みを説明します。 |
| [Troubleshooting](docs/guides/troubleshooting.md) / [困ったとき](docs/guides/ja/troubleshooting.md) | Diagnose a failed deal, move or sound.<br>配れない、手を打てない、音が鳴らないときに確認します。 |
| [Upgrading](docs/guides/upgrading.md) / [更新](docs/guides/ja/upgrading.md) | Update or move from another game.<br>バージョンを更新したり、別のゲームから移行したりします。 |
| [Game features / ゲームの特長](docs/guides/game-features.md) | Rules, deck, computer and table.<br>ルール、デッキ、コンピューター、テーブルを紹介します。 |
| [Integration recipes / 組み込みの使用例](docs/guides/integration-recipes.md) | Examples for embedding, simulation and saving.<br>埋め込み、シミュレーション、保存の例を載せています。 |
| [API overview / API の概要](docs/guides/api-overview.md) | Signatures for the rules, deck and table.<br>ルール、デッキ、テーブルの関数の形を確認できます。 |
| [Appearance and sound / 見た目と効果音](docs/guides/appearance-and-sound.md) | Cloth, CSS variables and sound controls.<br>テーブルの色、CSS 変数、効果音を設定します。 |
| [Language settings / 言語の設定](docs/guides/language-settings.md) | Choose a language and replace strings.<br>言語を選び、文言を置き換えます。 |
| [Table accessibility / テーブルのアクセシビリティ](docs/guides/table-accessibility.md) | Keyboard, screen reader and display support.<br>キーボード、スクリーンリーダー、表示設定への対応を説明します。 |
| [Project development / パッケージの開発](docs/guides/project-development.md) | Support, roadmap, source layout and checks.<br>対応環境、今後の予定、ソースの構成、検証方法を載せています。 |
| [Plain HTML and CDNs](docs/guides/html-and-cdn.md) / [HTML と CDN](docs/guides/ja/html-and-cdn.md) | One script tag from jsDelivr or unpkg.<br>jsDelivr か unpkg の script タグ1つで使います。 |
| [Vite and webpack](docs/guides/bundlers.md) / [Vite と webpack](docs/guides/ja/bundlers.md) | Install it and put a table in a bundled project.<br>インストールして、バンドラーを使うプロジェクトにテーブルを置きます。 |
| [Embed in an iframe](docs/guides/embed-in-an-iframe.md) / [iframe で埋め込む](docs/guides/ja/embed-in-an-iframe.md) | A table to play, with no code of your own.<br>コードを書かずに、ページに遊べるテーブルを置きます。 |
| [React, Vue, Svelte and Angular](docs/guides/frameworks.md) / [React、Vue、Svelte、Angular](docs/guides/ja/frameworks.md) | Show the table's element in each framework.<br>各フレームワークで、テーブルの要素を表示します。 |
| [TypeScript and Node](docs/guides/typescript-and-node.md) / [TypeScript と Node](docs/guides/ja/typescript-and-node.md) | The types, and the rules on a server.<br>型定義と、サーバーでのルールの使い方です。 |

## The rules / ルール

| Rule / ルール | Classic / クラシック | Party / パーティー | Option / オプション |
| --- | --- | --- | --- |
| Cards dealt<br>配る枚数 | 7 | 5 | `deal: 7 \| 5` |
| Stacking draw cards<br>ドローカードの重ね出し | off<br>なし | any on any<br>どの組み合わせでも可 | `stacking: "off" \| "same" \| "any"` |
| Jump-in (an identical card, out of turn)<br>割り込み（同じカードを自分の番以外に出す） | off<br>なし | on<br>あり | `jumpIn` |
| Sevens and zeros (a 7 swaps hands, a 0 passes every hand on)<br>7と0の手札移動（7で手札を交換し、0で全員の手札を回す） | off<br>なし | on<br>あり | `sevenZero` |
| Drawing<br>カードを引く | one card<br>1枚 | one card<br>1枚 | `drawToMatch` |
| Wild Draw Four<br>ワイルドドローフォー | may be challenged<br>挑戦できる | may be challenged<br>挑戦できる | `wildFour: "challenge" \| "strict"` |
| Finish on a number card (an action card or a wild cannot be the last card of a hand: that player draws instead)<br>数字カードで上がる（アクションカードやワイルドを手札の最後の1枚として出せず、代わりに引く） | off<br>なし | off<br>なし | `finishOnNumber` |
| Mode: the deck and how a draw is dealt (`all-wild`: 112 wilds, nothing else; `launcher`: a draw fires 1 to 4 cards, a Draw Two 2 to 6, a Wild Draw Four 4 to 10, and nothing stacks)<br>モード。デッキとカードの引き方を決めます（`all-wild` はワイルド112枚のみ、`launcher` は通常のドローで1〜4枚、ドローツーで2〜6枚、ワイルドドローフォーで4〜10枚が飛び出し、重ね出しはできません） | classic | classic | `mode: "classic" \| "all-wild" \| "launcher" \| "ruthless" \| "flip"` |

**Ruthless** uses 168 cards. Draw until you can play and play that card.
Stack a draw of equal or greater size. Sevens always swap hands and zeros
pass them on. Discard All clears a colour. Skip Everyone gives you another
turn. Colour Roulette makes the next player draw until they find the chosen
colour. At 25 cards you are out. The last player left wins the hand.

**ルースレス** は168枚です。出せるまで引き、そのカードを出します。同じ枚数以上のドローカードを重ねられます。7で手札を交換し、0で全員の手札を回します。同じ色を全部出せるカードや、全員を飛ばしてもう一度自分の番になるカードがあります。色ルーレットでは、次の人は指定の色が出るまで引きます。手札が25枚になると脱落し、最後に残った人が勝ちです。

**Flip** uses 112 two-sided cards. A Flip turns over every hand and reverses
both piles. The dark colours are pink, orange, teal and violet. The light
side has Draw One and Wild Draw Two. The dark side has Draw Five, Skip
Everyone and Wild Draw Colour. The `wildFour` option governs both wild draws.
A failed challenge adds two cards. Only draws with a fixed count can stack.
Wild Draw Colour cannot start or join a stack. A Flip card ends in `l` or `d`.
Use `hitotsuOtherSide(card)` to get its other face.

**フリップ** は両面のカード112枚です。フリップで全員の手札を裏返し、両方の山をひっくり返します。暗い面の色はピンク、オレンジ、青緑、紫です。明るい面にはドロー1とワイルドドロー2、暗い面にはドロー5、全員スキップ、ワイルドドローカラーがあります。どちらのワイルドドローも `wildFour` の設定に従います。挑戦に失敗すると2枚余分に引きます。引く枚数が決まっているドローカードは重ねられます。ワイルドドローカラーは重ねられず、その上にも重ねられません。カード名の末尾は `l` または `d` です。反対の面は `hitotsuOtherSide(card)` で調べられます。

The length is separate: `startHitotsu(size, …)` with 200 or 500 points, or 1
for a single hand. A card left in a hand scores its number, an action card 20
and a wild 50. A hand nobody can finish, with the stock and pile spent and
everybody passing, goes to whoever holds the fewest points.

試合の長さは別に指定します。`startHitotsu(size, …)` で目標を200点か500点に設定し、1回勝負なら1を指定します。手札に残った数字カードはその数字、アクションカードは20点、ワイルドは50点です。山札も捨て札も尽きて全員がパスし、誰も上がれない場合は、手札の合計点が最も少ない人の勝ちです。

A card is a short name: its colour (`R`, `Y`, `G`, `B`, or `W` for a wild),
its face (a digit, `S` skip, `R` reverse, `D` draw two, `W` wild, `F` wild draw
four) and which copy it is. The two red fives are `R50` and `R51`.

カードは色（`R`、`Y`、`G`、`B`、ワイルドなら `W`）、絵柄（数字、スキップの `S`、リバースの `R`、ドローツーの `D`、ワイルドの `W`、ワイルドドローフォーの `F`）、同じカードを区別する番号を合わせた短い名前で表します。赤の5は2枚あり、`R50` と `R51` です。

## The command line / コマンドライン

```sh
npx @johnmorrisdotca/hitotsu deal --seed 42                  # the hands, and the card to start the pile
npx @johnmorrisdotca/hitotsu play --seed 42 --players 3 --rules party
npx @johnmorrisdotca/hitotsu play --seed 42 --saved > game.json
npx @johnmorrisdotca/hitotsu check game.json                 # read it back through the rules
```

| Command or option / コマンドまたはオプション | What it does / 役割 |
| --- | --- |
| `deal` | prints each seat's hand and the card the pile starts with<br>各席の手札と、場に出す最初のカードを表示します |
| `play` | computers play a whole game; prints who won and the scores<br>コンピューターがゲームを最後まで遊び、勝者と得点を表示します |
| `check <file>` | reads a saved game back through the rules, from a file, from `--stdin`, or given as the text itself; exits 1 if the rules cannot play it out<br>保存データをファイル、`--stdin`、またはテキストそのものから読み、ルールどおりに再現します。再現できないときは終了コード1を返します |
| `-s`, `--seed N` | the number the deals are shuffled from; a fresh one is named on standard error if not given<br>配るカードをシャッフルするための数値です。省略すると新しいシードを標準エラー出力に表示します |
| `-p`, `--players N` | how many play, 2 to 8 (4 if not given)<br>遊ぶ人数です。2〜8人で、省略すると4人です |
| `--rules R` | `classic` (the default) or `party`<br>`classic`（既定）か `party` |
| `--mode M` | `classic` (the default), `all-wild`, `launcher`, `ruthless` or `flip`<br>`classic`（既定）、`all-wild`、`launcher`、`ruthless`、`flip` |
| `--size N` | `1` for a single hand (the default), `200` or `500` points<br>1回勝負なら `1`（既定）、得点制なら `200` か `500` |
| `--saved` | `play`: prints the saved game and nothing else<br>`play` で保存データだけを表示します |
| `--stdin` | `check`: reads the saved game from standard input<br>`check` で保存データを標準入力から読みます |
| `-j`, `--json` | prints JSON<br>JSON で表示します |
| `--lang L` | `en`, `ja` or `fr` |

The exit code is 0 when all went well, 1 when what was asked for could not be
done and 2 when the command itself was wrong. The same seed prints the same
cards on every machine.

終了コードは、正常に終われば0、指定された処理を行えなければ1、コマンド自体が正しくなければ2です。同じシードを指定すると、どの端末でも同じカードが表示されます。

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/hitotsu/docs/) has bilingual guides, local search and every public export’s signature, parameters, return values and checked examples. `pnpm docs:site` builds it from the source; the [API index](https://johnmorrisdotca.github.io/hitotsu/api.html) keeps its existing anchors.

[ドキュメント](https://johnmorrisdotca.github.io/hitotsu/docs/)には、英語と日本語のガイド、サイト内検索、公開されているすべてのエクスポートのシグネチャ、引数、戻り値、動作を確かめた例があります。`pnpm docs:site` でソースから生成します。[API 索引](https://johnmorrisdotca.github.io/hitotsu/api.html)のアンカーはこれまでどおり使えます。

Every function is pure, and every type is exported.

どの関数も純粋関数で、すべての型をエクスポートしています。

See the [API overview](docs/guides/api-overview.md) for the rules, the deck, saved games and the table.

ルール、デッキ、ゲームの保存、テーブルの関数は、[API の概要](docs/guides/api-overview.md)をご覧ください。

### Entry points / エントリーポイント

| Import / インポート先 | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/hitotsu` | The rules, the deck, the computer player, saved games, the table functions, the card's drawing and `mountHitotsu`<br>ルール、デッキ、コンピューター、ゲームの保存、テーブルの関数、カードの描画、`mountHitotsu` |
| `@johnmorrisdotca/hitotsu/element` | The `<hitotsu-table>` class and `defineHitotsuTable()`, which registers nothing until called<br>`<hitotsu-table>` のクラスと `defineHitotsuTable()`。関数を呼ぶまで登録しません |
| `@johnmorrisdotca/hitotsu/element/define` | Registers `<hitotsu-table>` by being imported (`/element-define` is the same file under its first name)<br>インポートすると `<hitotsu-table>` を登録します（`/element-define` は同じファイルの以前の名前です） |
| `@johnmorrisdotca/hitotsu/react` | `HitotsuTable`, `HitotsuCardImage` and `HitotsuCardDrawing` |
| `@johnmorrisdotca/hitotsu/card-sounds` | `createCardSounds`: the card sounds, to mute or hand to a table<br>`createCardSounds` でカードの効果音を作れます。消音したりテーブルに渡したりできます |

### The calls to learn first / 最初に覚える関数

| Call / 関数 | What it does / 役割 |
| --- | --- |
| `startHitotsu(size, players, seed, options, computers)` | A new game, or `null` outside the limits<br>新しいゲームを返します。設定範囲を外れると `null` を返します |
| `hitotsuMoves(game)` | Every legal move for the player to move<br>今の番のプレイヤーが打てる手をすべて返します |
| `playHitotsu(game, move)` | The game after a move, or `null` for a move the rules refuse<br>手を打ったあとのゲームを返します。ルール上打てない手の場合は `null` を返します |
| `hitotsuComputer(game)` | A move for the player to move<br>今の番のプレイヤーの手を返します |
| `encodeHitotsu(game)` and `decodeHitotsu(text)` | A game as one line of text, and back<br>ゲームを1行のテキストに変換し、テキストから元に戻します |
| `mountHitotsu(element, options)` | The table, in plain DOM<br>DOM を直接使ってテーブルを表示します |

## Theming / 見た目の設定

See [Appearance and sound](docs/guides/appearance-and-sound.md) for CSS variables and table cloths.

CSS 変数とテーブルの色については、[見た目と効果音](docs/guides/appearance-and-sound.md)をご覧ください。

## Limits / 上限と設定範囲

| Limit / 項目 | Value / 値 | Constant / 定数 |
| --- | --- | --- |
| Players<br>プレイヤー | 2 to 8<br>2〜8人 | `HITOTSU_MOST_PLAYERS` |
| How long a game lasts<br>試合の長さ | 1 (a single hand), 200 or 500 points<br>1（1回勝負）、200点、500点のいずれか | `HITOTSU_SIZES` |
| Cards in the deck<br>デッキの枚数 | 108 | `HITOTSU_DECK_SIZE` |
| Cards dealt<br>配る枚数 | 7, or 5 in party mode<br>7枚。パーティーモードは5枚 | `deal` in the options<br>オプションの `deal` |
| Cards taken for forgetting to call<br>掛け声を忘れたときに引く枚数 | 2 | `HITOTSU_CAUGHT` |
| Cards taken for a Wild Draw Four challenged and found honest<br>ワイルドドローフォーに挑戦して、相手にブラフがなかったときに引く枚数 | 6 | `HITOTSU_CHALLENGE_LOST` |
| A seed on the command line<br>コマンドラインで指定するシード | a whole number from 1 to 2,147,483,647<br>1〜2,147,483,647の整数 | `SEED_MOST` |

`startHitotsu` returns `null` for anything outside them, and `playHitotsu`
returns `null` for a move the rules refuse. The command line takes the same
limits.

`startHitotsu` は設定範囲を外れると `null` を返し、`playHitotsu` はルール上打てない手に対して `null` を返します。コマンドラインも設定範囲は同じです。

## Accessibility / アクセシビリティ

See [Table accessibility](docs/guides/table-accessibility.md) for keyboard, screen reader and display support.

キーボード、スクリーンリーダー、表示設定への対応は、[テーブルのアクセシビリティ](docs/guides/table-accessibility.md)をご覧ください。

## Browser support / 対応ブラウザー

See [Project development](docs/guides/project-development.md) for supported browsers and runtimes.

対応するブラウザーと実行環境は、[パッケージの開発](docs/guides/project-development.md)をご覧ください。

## Languages / 対応言語

See [Language settings](docs/guides/language-settings.md) to choose a language and replace the table’s words.

言語の指定や文言の置き換え方は、[言語の設定](docs/guides/language-settings.md)をご覧ください。

## Roadmap / 今後の予定

See [Project development](docs/guides/project-development.md) for planned rules, table changes and translations.

追加予定のルール、テーブルの変更、翻訳は、[パッケージの開発](docs/guides/project-development.md)をご覧ください。

## Architecture / 構成

See [Project development](docs/guides/project-development.md) for the source tree and how the rules and table fit together.

ソースの構成やルールとテーブルの関係は、[パッケージの開発](docs/guides/project-development.md)をご覧ください。

<a name="the-name"></a>

## The name / 名前の由来

*Hitotsu* (一つ) is Japanese for "one", the word for a single thing when you
count. It is said in three beats, *hi-to-tsu*. It is
also the call at this table, made with one card left in your hand, which is
why the game and the package carry it.

*Hitotsu*（一つ）は、日本語で物を数えるときの「1個」を表す言葉です。「ひ・と・つ」と3拍で発音します。テーブルで手札が1枚になったときの掛け声でもあるので、ゲームとパッケージの名前に使っています。

## Where it comes from, and where it is used / 成り立ちと利用例

It began as the colour-card game on [Itsutsu](https://itsutsu.com/games/hitotsu),
which uses this package for its rules, its computer player, its tables on
several devices and its cards. The [demo](https://johnmorrisdotca.github.io/hitotsu/)
is the table, set up with a few presses.

もともとは [Itsutsu](https://itsutsu.com/games/hitotsu) の色を合わせるカードゲームとして始まりました。同サイトではルール、コンピューター、複数の端末で遊ぶテーブル、カードにこのパッケージを使っています。[デモ](https://johnmorrisdotca.github.io/hitotsu/)では、数回の操作でテーブルを設定できます。

### Used by / 利用しているサイト

- [Itsutsu](https://itsutsu.com/games/hitotsu), a site for board and table games, for its rules, its computer player, its tables on several devices and its cards.

  ボードゲームやテーブルゲームを遊べるサイト [Itsutsu](https://itsutsu.com/games/hitotsu) では、ルール、コンピューター、複数の端末で遊ぶテーブル、カードに使っています。

Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/hitotsu/issues/new?template=add-my-project.md).

どこかで使っていますか。[ぜひ教えてください](https://github.com/johnmorrisdotca/hitotsu/issues/new?template=add-my-project.md)。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Hitotsu is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Hitotsu は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Hitotsu.** All the demos share one header and footer and link to each other.

**このパッケージは Hitotsu です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

See [Project development](docs/guides/project-development.md) for development commands and screenshot checks.

開発用コマンドとスクリーンショットの確認方法は、[パッケージの開発](docs/guides/project-development.md)をご覧ください。

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). Please follow the [code of conduct](./CODE_OF_CONDUCT.md). Ideas and pull requests are welcome.

[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。[行動規範](./CODE_OF_CONDUCT.md)を守ってください。アイデアやプルリクエストを歓迎します。

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md).

[CHANGELOG.md](./CHANGELOG.md) をご覧ください。

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris. The card sounds are Kenney's Casino Audio, which is CC0: [CREDITS.md](./CREDITS.md) says which recordings, where each came from and the day its licence was checked, and the package ships it.

コードは [MIT ライセンス](./LICENSE)です（© John Morris）。カードの効果音は Kenney の Casino Audio（CC0）です。[CREDITS.md](./CREDITS.md) に、使った録音、それぞれの出典、ライセンスを確認した日を載せています。CREDITS.md はパッケージに同梱しています。
