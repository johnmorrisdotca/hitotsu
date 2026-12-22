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
  <a href="https://johnmorrisdotca.github.io/hitotsu/docs/api/main/index.html"><img alt="44.1 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-44.1%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/hitotsu#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/hitotsu/"><strong>Play a hand →</strong></a> · <a href="https://johnmorrisdotca.github.io/hitotsu/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/hitotsu/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/hitotsu/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English, a few turns into a classic game for four: the page header with the language chooser, Docs and API reference links, five cloth patches and the Help switch, the choices of rules, computers and sound, the seats along the top (You outlined because it is your turn, and three computers), the stock face down and a card in play on the green felt, and your hand with the cards that may be played glowing" width="600">
</picture>
<br><em>The demo on a desk: a classic game for four, three turns in.</em>
<br><em>パソコンでのデモです。4人でクラシックルールを遊び始めて3手目です。</em>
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

*Hitotsu* は日本語の「一つ」で、手札が1枚になったときの掛け声です。もともとはボードゲームやテーブルゲームを遊べるサイト [Itsutsu](https://itsutsu.com/games/hitotsu) の色を合わせるカードゲームです。同サイトではルール、コンピューター、複数の端末で遊ぶテーブル、カードにこのパッケージを使っています。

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

- **The familiar game.** Numbers in four colours, Skip, Reverse, Draw Two,
  Wild and Wild Draw Four; the call with one card left, and two cards for
  forgetting it. Scored by the cards left in the other hands, to 200 or 500
  points, or a single hand.
  **おなじみの遊び方。** 4色の数字カードに、スキップ、リバース、ドローツー、ワイルド、ワイルドドローフォーがあります。手札が1枚になったら「ヒトツ！」と言い、忘れると2枚引きます。ほかの人の手札に残ったカードを得点にし、200点か500点を目指すか、1回戦だけ遊びます。
- **The house rules, as options.** Stacking draw cards (the same card, or any
  on any), jump-in, sevens and zeros, draw until you can play, and the Wild
  Draw Four challenged or played without bluffing. `HITOTSU_CLASSIC` and
  `HITOTSU_PARTY` are ready-made; mix your own.
  **ハウスルールをオプションで選べます。** ドローカードの重ね出し（同じカードだけ、またはどの組み合わせでも）、割り込み、7と0の手札移動、出せるまで引くルール、ワイルドドローフォーへの挑戦やブラフなしの設定があります。用意されている `HITOTSU_CLASSIC` と `HITOTSU_PARTY` のほか、自分で組み合わせることもできます。
- **Pure and replayable.** Every function takes a game and returns a new one.
  A game is its set-up, a seed and its moves, kept as one line of text and read
  back by playing the moves again through the rules, so a saved game can never
  hold a position the rules would not reach.
  **純粋関数で進め、再現できます。** どの関数もゲームの状態を受け取り、新しい状態を返します。設定、シード、手順を1行のテキストに保存し、読み込むときにルールどおりに手順を再現します。ルール上あり得ない局面は保存データに入りません。
- **A computer player** that stacks rather than takes, challenges a big hand's
  Wild Draw Four, saves its wilds, never bluffs and always calls. It sees only
  what a player at the table could.
  **コンピューター。** 引く代わりにドローカードを重ね、手札が多い相手のワイルドドローフォーには挑戦し、ワイルドは温存します。ブラフはせず、手札が1枚になったら必ず「ヒトツ！」と言います。テーブルにいる人と同じ情報だけを見ます。
- **Ready for several devices.** `readTableSetUp`, `startTable` and
  `readTableMove` check what arrives over the wire, and jumping in, a race no
  server can referee fairly, is taken off.
  **複数の端末に対応しています。** `readTableSetUp`、`startTable`、`readTableMove` は通信で受け取ったデータを確かめます。割り込みは、どちらが早かったかをサーバーで公平に判定できないため無効になります。
- **A deck of its own**, drawn as SVG: each colour carries one of the five
  elements in its corners (火 fire, 土 earth, 木 wood, 水 water), so no card is
  told by colour alone.
  **SVG で描いた専用デッキ。** 色ごとに五行のうち一つ（火・土・木・水）をカードの隅に入れているので、色だけに頼らず見分けられます。
- **A table for any page**, in plain DOM, as a `<hitotsu-table>` tag, and as
  React components for the table and the cards. Light and dark, and themeable.
  **どのページにも置けるテーブル。** DOM を直接使う方法、`<hitotsu-table>` タグ、テーブルとカードを表示する React コンポーネントが使えます。ライト・ダーク表示に対応し、見た目も変えられます。
- **English, Japanese and French**, at the table and on the command line, following the
  page's `lang`.
  **英語、日本語、フランス語。** テーブルとコマンドラインに対応しており、ページの `lang` に従います。
- **Card sounds**, optional: cards dealt, played and shuffled, from real
  recordings, fetched only when the first one plays.
  **カードの効果音。** 配る音、出す音、シャッフルする音には実際の録音を使います。効果音は任意で、最初に音を鳴らすときに読み込みます。
- **A command line**, `hitotsu`, that deals a game, lets computers play it out
  and reads a saved game back through the rules.
  **コマンドライン。** `hitotsu` でカードを配り、コンピューターに最後まで遊ばせ、ゲームの保存データをルールどおりに再現できます。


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
<br><em><strong>デッキ。</strong> 4色には隅に五行の文字があり、色だけに頼らずカードを見分けられます。ワイルドもあります。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/set-up-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/set-up-desk-light.webp" alt="The demo's choices on a desk: the rules (Classic chosen, Party), the number of computers (1, 3 chosen, 5, 7), the Sound switch (Off chosen, On), the Deal again button, and the line Classic: seven cards, one hand; match the colour or the number; draw cards may not be stacked" width="400">
</picture>
<br><em><strong>The options.</strong> Classic or party rules, one to seven computers, and sound.</em>
<br><em><strong>設定。</strong> クラシックかパーティーのルール、コンピューター1〜7人、効果音を選べます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/using-it-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/hitotsu/main/docs/images/using-it-desk-light.webp" alt="The demo's Using it panel on a desk: the table as a tag with its script line, as a script call to mountHitotsu, and the same deal on the command line, each in a box with a Copy button" width="400">
</picture>
<br><em><strong>The code behind the table.</strong> The panel shows the tag, the script and the command line that make the game on the screen.</em>
<br><em><strong>テーブルを作るコード。</strong> 画面のゲームを作るタグ、スクリプト、コマンドラインがパネルに表示されます。</em>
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

[埋め込みを作成](https://johnmorrisdotca.github.io/hitotsu/builder.html)すると、その場でプレビューしながら、カスタム要素、iframe、モジュール、React、Vue、Svelte、Angular、または素の HTML のコードを取得できます。[埋め込みガイド](docs/embeds.md)では、埋め込み先の設定、対応する試合の長さ、フレーム間のメッセージを説明します。

### As a tag / タグで使う

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/hitotsu@1/dist/element-define.js"></script>

<hitotsu-table rules="party" computers="5" sound></hitotsu-table>
<hitotsu-table lang="ja" players="あなた,アキ,ベン"></hitotsu-table>
```

| Attribute / 属性 | What it does / 役割 |
| --- | --- |
| `rules` | `classic` (the default) or `party`<br>`classic`（既定）か `party` |
| `mode` | `classic` (the default), `all-wild` (a deck of wilds only) or `launcher` (a random number of cards fired in place of a draw)<br>`classic`（既定）、`all-wild`（ワイルドだけのデッキ）、`launcher`（引く代わりにランダムな枚数を出す） |
| `computers` | how many computers sit with you, 1 to 7<br>一緒に遊ぶコンピューターの数。1〜7人 |
| `players` | the names at the table, comma-separated, seat 0 first (yours); two to eight of them<br>各席の名前をカンマで区切り、自分の席（席0）から順に2〜8人分 |
| `size` | display `small`, `medium` or `large`; numeric `1`, `200`, `500` remain match-point aliases<br>表示サイズは `small`、`medium`、`large`。数値の `1`、`200`、`500` は引き続き試合の目標点の指定にも使えます |
| `points` | `1` for a single hand (default), or `200` / `500`; overrides numeric `size`<br>1回戦なら `1`（既定）、得点制なら `200` か `500`。数値の `size` より優先します |
| `theme` | `auto` (default), `light` or `dark`<br>`auto`（既定）、`light`、`dark` のいずれか |
| `cloth` | the felt's cloth: `green` (unless said), `blue`, `red`, `black` or `wood`, the family's five; changed in place, keeping the game<br>台の布はシリーズ共通の5種類で、`green`（指定がない場合）、`blue`、`red`、`black`、`wood`。ゲームを続けたまま切り替えられます |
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

ゲームの設定を変えると配り直し、言語、効果音、見た目を変えたときはプレイを続けられます。属性はプロパティに反映され、`options` はテーブル本来の設定をすべて受け付けます。手を打つたびに、バブルしてシャドウ DOM の外にも届く `hitotsu-move` イベントが発生します。`detail` には JSON にできるゲームのコピーが入り、プレイヤー名は共通の席ラベルに置き換わります。要素には `game` プロパティと `deal()` メソッドもあります。上のスクリプトは `@johnmorrisdotca/hitotsu/element/define`（`@johnmorrisdotca/hitotsu/element-define` は同じファイルの以前の名前）で、インポートするとタグが登録されます。`@johnmorrisdotca/hitotsu/element` は同じクラスを公開し、`defineHitotsuTable()` を呼ぶまで登録しません。未知のタグをそのまま通すフレームワークなら使えます。Vue では `hitotsu-` で始まるタグをカスタム要素として指定し（`isCustomElement`）、Angular では `CUSTOM_ELEMENTS_SCHEMA` が必要です。

### A table with a script / スクリプトでテーブルを置く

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

### Just the rules / ルールだけ使う

```ts
import { HITOTSU_PARTY, hitotsuComputer, hitotsuMoves, hitotsuWinners, playHitotsu, startHitotsu } from "@johnmorrisdotca/hitotsu";

let game = startHitotsu(1, ["Ann", "Ben", "Cy"], 42, HITOTSU_PARTY)!; // one hand, seed 42
hitotsuMoves(game);                  // every legal move for the player to move
game = playHitotsu(game, { draw: true })!;   // null for a move the rules refuse
while (game.phase === "playing") game = playHitotsu(game, hitotsuComputer(game))!;
hitotsuWinners(game);                // [1]
```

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

リリースでこれらの例に触れる前に、`scripts/check-frameworks.mjs` でこのページからそのまま取り出します。それぞれ個別のプロジェクトで配布用の tarball からビルドし、両方のブラウザーでテーブルをタップして遊びます。

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript and JavaScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例も、コピーすればそのまま使えます。TypeScript と JavaScript の例は、ビルド済みのパッケージに対して CI で実行しています（`pnpm test:readme`）。掲載している出力も実際に表示されたものです。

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

### Listening to every move / 手を打つたびに通知を受け取る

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

### A thousand games, in a loop / ループで千回対戦する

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

### The house rules, as options / オプションでハウスルールを選ぶ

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

### Keep a game as one line of text / ゲームを1行のテキストに保存する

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

### A table for several devices / 複数の端末で遊ぶテーブル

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

### A card as a picture, in words / カードの絵と読み上げ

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

### Card sounds, off until asked / 必要なときだけカードの音を鳴らす

`sound: true` plays a card dealt, a card played and the deck shuffled, from real recordings fetched when the first one plays. For your own control, `createCardSounds` gives a sound you can mute and set the volume of.

`sound: true` を指定すると、カードを配る音、出す音、デッキをシャッフルする音が鳴ります。実際の録音は最初に音を鳴らすときに読み込みます。自分で音を調整する場合は、`createCardSounds` で消音や音量の設定ができる効果音を作れます。

```ts no-run
import { createCardSounds } from "@johnmorrisdotca/hitotsu/card-sounds";
import { mountHitotsu } from "@johnmorrisdotca/hitotsu";

const sound = createCardSounds({ muted: true, volume: 0.5 });
mountHitotsu(document.querySelector<HTMLElement>("#table")!, { sound });
document.querySelector("#unmute")!.addEventListener("click", () => sound.setMuted(false));   // a browser lets a page make sound only after a touch
```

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
| Mode: the deck and how a draw is dealt (`all-wild`: 112 wilds, nothing else; `launcher`: a draw fires 1 to 4 cards, a Draw Two 2 to 6, a Wild Draw Four 4 to 10, and nothing stacks)<br>モード。デッキとカードの引き方を決めます（`all-wild` はワイルド112枚のみ、`launcher` は通常のドローで1〜4枚、ドローツーで2〜6枚、ワイルドドローフォーで4〜10枚が飛び出し、重ね出しはできません） | classic | classic | `mode: "classic" \| "all-wild" \| "launcher"` |

The length is separate: `startHitotsu(size, …)` with 200 or 500 points, or 1
for a single hand. A card left in a hand scores its number, an action card 20
and a wild 50. A hand nobody can finish, with the stock and pile spent and
everybody passing, goes to whoever holds the fewest points.

試合の長さは別に指定します。`startHitotsu(size, …)` で目標を200点か500点に設定し、1回戦だけなら1を指定します。手札に残った数字カードはその数字、アクションカードは20点、ワイルドは50点です。山札も捨て札も尽きて全員がパスし、誰も上がれない場合は、手札の合計点が最も少ない人の勝ちです。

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
| `--size N` | `1` for a single hand (the default), `200` or `500` points<br>1回戦だけなら `1`（既定）、得点制なら `200` か `500` |
| `--saved` | `play`: prints the saved game and nothing else<br>`play` で保存データだけを表示します |
| `--stdin` | `check`: reads the saved game from standard input<br>`check` で保存データを標準入力から読みます |
| `-j`, `--json` | prints JSON<br>JSON で表示します |
| `--lang L` | `en`, `ja` or `fr` |

The exit code is 0 when all went well, 1 when what was asked for could not be
done and 2 when the command itself was wrong. The same seed prints the same
cards on every machine.

終了コードは、正常に終われば0、指定された処理を行えなければ1、コマンド自体が正しくなければ2です。同じシードを指定すると、どの端末でも同じカードが表示されます。

## Keeping a game / ゲームの保存

A game is its set-up, a seed and its moves, kept as one line of text:
`encodeHitotsu(game)` and `decodeHitotsu(text)`. Reading it back plays every
move again through the rules, so a saved game can never hold a position the
rules would not reach, and a game that was changed by hand reads as `null`.
`readHitotsuOptions` and `readHitotsuMove` check what arrives over the wire,
and the table functions under the API below run a game on several devices.

ゲームの設定、シード、手順は、`encodeHitotsu(game)` と `decodeHitotsu(text)` で1行のテキストに保存したり読み込んだりできます。読み込むときにすべての手をルールどおりに再現するので、ルール上あり得ない局面は保存データに入らず、手で書き換えたゲームは `null` になります。`readHitotsuOptions` と `readHitotsuMove` は通信で受け取ったデータを確かめ、下の API にあるテーブル用の関数で複数の端末から遊べます。

## Sounds / 効果音

Off unless asked: `sound: true` (or the `sound` attribute) plays a card dealt,
a card played and the deck shuffled, from real recordings. Nothing is fetched
until the first sound plays, and where a browser cannot play them a short sound
made in the page stands in. For your own control, `createCardSounds` from
`@johnmorrisdotca/hitotsu/card-sounds` gives a sound you can mute, set the
volume of and hand to `sound`.

効果音は指定しなければ鳴りません。`sound: true` または `sound` 属性を指定すると、配る音、出す音、シャッフルする音に実際の録音を使います。最初に音を鳴らすまでは何も読み込まず、ブラウザーで録音を再生できないときはページ上で作った短い音が代わりに鳴ります。音を自分で調整するには、`@johnmorrisdotca/hitotsu/card-sounds` の `createCardSounds` を使います。消音や音量の調整ができる効果音を作り、`sound` に渡せます。

The recordings are Kenney's Casino Audio, CC0, and
[CREDITS.md](./CREDITS.md) says which, with where each came from and
the day its licence was checked.

録音は上記の CC0 の音源です。[CREDITS.md](./CREDITS.md) に、使った録音、出典、ライセンスを確認した日を載せています。

## API / API リファレンス

The [documentation](https://johnmorrisdotca.github.io/hitotsu/docs/) has bilingual guides, local search and every public export’s signature, parameters, return values and checked examples. `pnpm docs:site` builds it from the source; the [API index](https://johnmorrisdotca.github.io/hitotsu/api.html) keeps its existing anchors.

Every function is pure, and every type is exported.

### Playing / ゲームを進める

```ts no-check
startHitotsu(size, players, seed?, options?, computers?): HitotsuGame | null
hitotsuMoves(game): HitotsuMove[]          // the player to move's legal moves
hitotsuJumpIns(game): HitotsuMove[]        // cards other seats may jump in with
playHitotsu(game, move): HitotsuGame | null
hitotsuWinners(game): number[]
hitotsuTop(game), hitotsuPlayable(game), hitotsuMatches(game, card)

type HitotsuMove =
  | { play: HitotsuCard; colour?: HitotsuColour; swap?: number; call?: boolean }
  | { draw: true } | { pass: true } | { take: true } | { challenge: true }
  | { jump: HitotsuCard; seat: number; colour?: HitotsuColour; swap?: number; call?: boolean };
```

### One seat's view / 一つの席から見たゲーム

```ts no-check
movesFor(game, seat)            // its turn's moves, or its jump-ins at another's turn
playableFor(game, seat)         // the cards it may put down now
callMatters(game, seat)         // whether calling Hitotsu! is a choice now
waysFor(game, seat, card, call) // each way that card may go down
quickMove(game, seat, card, call) // the one way, or null if there is a colour or a seat to choose
```

### The computer / コンピューター

```ts no-check
hitotsuComputer(game): HitotsuMove           // for the player to move
hitotsuComputerJump(game): HitotsuMove | null // a computer seat jumping in
```

### Keeping a game, and tables on several devices / ゲームの保存と複数の端末での対戦

```ts no-check
encodeHitotsu(game): string
decodeHitotsu(text): HitotsuGame | null      // replays every move through the rules
readHitotsuOptions(sent), readHitotsuMove(sent)

readTableSetUp(sent): { seed, options } | null   // jumping in taken off
startTable(size, count, sent, computers?): HitotsuGame | null
readTableMove(sent): HitotsuMove | null          // never a jump
tableToPlay(game), tableComputerMove(game, seat), namedTable(game, names)
```

### The deck and its design / デッキとカードのデザイン

```ts no-check
HITOTSU_DECK, shuffledHitotsu(seed, hand), sortHitotsu(hand)
colourOf(card), faceOf(card), isWild(card), hitotsuPoints(card), hitotsuWords(card)

hitotsuCardSvg(card | null, { width?, called?, title? }): string
hitotsuCardShapes(card | null, called?): HitotsuShape[]
HITOTSU_COLOUR_LOOK, HITOTSU_FACE_MARK
```

`hitotsuCardShapes` is the design, once: `hitotsuCardSvg`, the table and the
React `HitotsuCardDrawing` all draw it.

### The table / テーブル

```ts no-check
mountHitotsu(element, {
  players?, computers?, rules?, size?, seed?,
  language?,         // "en" or "ja"; the page's language if not given
  computerMs?,       // how long a computer thinks: your window to jump in
  strings?,          // your own words, over the language's
  sound?,            // true, or a createCardSounds() of your own
  theme?,            // CSS variables, such as { "--ht-felt": "#234" }
  onMove?,
}): { game(), restart(options?), set(presentation), destroy() }

hitotsuStrings(language), hitotsuLanguageOf(tag), HITOTSU_STRINGS, HITOTSU_STRINGS_JA
defineHitotsuTable(tag?), defineTable(tag?)   // registers the default or a custom tag, from "/element"
createCardSounds({ muted?, volume? })           // from "/card-sounds"
```


### Entry points / エントリーポイント

| Import | What it holds |
| --- | --- |
| `@johnmorrisdotca/hitotsu` | The rules, the deck, the computer player, saved games, the table functions, the card's drawing and `mountHitotsu` |
| `@johnmorrisdotca/hitotsu/element` | The `<hitotsu-table>` class and `defineHitotsuTable()`, which registers nothing until called |
| `@johnmorrisdotca/hitotsu/element/define` | Registers `<hitotsu-table>` by being imported (`/element-define` is the same file under its first name) |
| `@johnmorrisdotca/hitotsu/react` | `HitotsuTable`, `HitotsuCardImage` and `HitotsuCardDrawing` |
| `@johnmorrisdotca/hitotsu/card-sounds` | `createCardSounds`: the card sounds, to mute or hand to a table |

### The calls to learn first / 最初に覚える関数

| Call | What it does |
| --- | --- |
| `startHitotsu(size, players, seed, options, computers)` | A new game, or `null` outside the limits |
| `hitotsuMoves(game)` | Every legal move for the player to move |
| `playHitotsu(game, move)` | The game after a move, or `null` for a move the rules refuse |
| `hitotsuComputer(game)` | A move for the player to move |
| `encodeHitotsu(game)` and `decodeHitotsu(text)` | A game as one line of text, and back |
| `mountHitotsu(element, options)` | The table, in plain DOM |

## Theming / 見た目の設定

Every colour is a CSS variable on `.ht-root`: `--ht-surface`, `--ht-ink`,
`--ht-muted`, `--ht-rule`, `--ht-felt`, `--ht-felt-deep`, `--ht-felt-ink`,
`--ht-accent`, `--ht-accent-ink`, `--ht-playable`, `--ht-radius`, `--ht-card`
and `--ht-font`. Pass them as `theme` when you mount, or set them in a rule on
`.ht-root`, such as `hitotsu-table .ht-root { --ht-felt: #234; }`. For the
family's five cloths, the same set as the boards on itsutsu.com, say `cloth="blue"`
on the tag or `cloth: "blue"` when you mount; `set({ cloth })` changes it in place,
and `theme` is laid over it. `HITOTSU_CLOTHS` lists the colours, and `clothVars`
gives them as variables. The demo's header patches choose it, and the code on the
page says which.

## Limits / 上限と設定範囲

| Limit | Value | Constant |
| --- | --- | --- |
| Players | 2 to 8 | `HITOTSU_MOST_PLAYERS` |
| How long a game lasts | 1 (a single hand), 200 or 500 points | `HITOTSU_SIZES` |
| Cards in the deck | 108 | `HITOTSU_DECK_SIZE` |
| Cards dealt | 7, or 5 in party mode | `deal` in the options |
| Cards taken for forgetting to call | 2 | `HITOTSU_CAUGHT` |
| Cards taken for a Wild Draw Four challenged and found honest | 6 | `HITOTSU_CHALLENGE_LOST` |
| A seed on the command line | a whole number from 1 to 2,147,483,647 | `SEED_MOST` |

`startHitotsu` returns `null` for anything outside them, and `playHitotsu`
returns `null` for a move the rules refuse. The command line takes the same
limits.

## Accessibility / アクセシビリティ

- **No card is told by colour alone.** Each colour carries one of the five elements in the card's corners (火 fire, 土 earth, 木 wood, 水 water, and 五 for a wild), and a face has its own mark (⊘ skip, ⇄ reverse, +2, +4), so a player who cannot tell red from green can still read the card.
- **A screen reader hears every card and every turn.** Each card in the hand is a real `button` labelled with its name ("red five", 赤の5), and a card that may not be played is disabled. The line that says whose turn it is and what is wanted is an `aria-live="polite"` region, so the game is followed without moving focus; what just happened ("Computer 1 took 2.") is a plain line under it, which a screen reader finds by reading on, and is not announced by itself.
- **The keyboard.** The whole table is native buttons: Tab to a card, the draw stock, the call of Hitotsu or a colour, Enter or Space to press it.
- **Touch targets and fit.** The table fits a phone at 390 pixels, with a hand that wraps rather than scrolls sideways.
- **Reduced motion.** The table's one transition, a card lifting when it may be played, is off under `prefers-reduced-motion`.
- **Sound is optional.** Off unless asked, never the only sign of anything: every move is also a line of text.
- **Light and dark** follow the page, and every colour is a CSS variable (see [Theming](#theming)).
- **Not yet.** The colour pairs have not been measured against WCAG contrast ratios, a computer takes 900 milliseconds to move (`computerMs` changes it) and a person cannot skip the wait, and the Japanese has not been read by a native reader (see [Languages](#languages)).

## Browser support / 対応ブラウザー

Any browser from the last few years: the core and the table need ES2020, and
the table CSS custom properties and `aspect-ratio` (Chrome and Edge 88,
Firefox 89, Safari 15). The demo's tests run in Chromium and WebKit, Safari's
engine. The core has no DOM and no platform needs at all, so it runs the same
in Node, Deno, Bun, a worker or a server function; the package is tested in
Node 22 and 24, on Linux, macOS and Windows, installed from the tarball npm
makes.

## Languages / 対応言語

The table speaks English, Japanese and French. It follows the page's `lang` (on the
element, an ancestor or the document) unless you say `language: "ja"` when you
mount it, and the `<hitotsu-table>` tag redraws when `<html lang>` changes, as
a language chooser does. Card names read to a screen reader follow it too: "red
five", 赤の5 or « cinq rouge ». The command line takes `--lang`, or the environment's
language.

```ts no-check
import { HITOTSU_STRINGS_JA, hitotsuStrings, mountHitotsu } from "@johnmorrisdotca/hitotsu";

mountHitotsu(table, { language: "ja" });                       // the Japanese words
mountHitotsu(table, { language: "ja", strings: { again: "もう一局" } }); // one of them changed
hitotsuStrings("ja") === HITOTSU_STRINGS_JA;                   // true
```

**Japanese: included; not yet reviewed by a native reader. Corrections
welcome.** Every Japanese string is listed beside its English in
[docs/strings-ja.md](./docs/strings-ja.md), and there is an
[issue template](https://github.com/johnmorrisdotca/hitotsu/issues/new?template=fix-a-translation.md)
for fixing one. The French (`HITOTSU_STRINGS_FR`, `language: "fr"`, `--lang fr`),
in Canadian French where the wording differs, is listed the same way in
[docs/strings-fr.md](./docs/strings-fr.md). Any other language is a table of
your own passed as `strings`.

## Roadmap / 今後の予定

- More house rules: seven-card Draw, No Mercy's bigger draw cards, and
  forced play
- A second computer player that counts cards
- A deal animation
- Another language: a table of your own works today, and a real one is a
  native reader's to write

Ideas and pull requests are welcome.

## Architecture / 構成

The rules, the computer player and the saved-game format are plain functions
over plain data with no DOM and no dependency: a game is a value, and every
move returns the next one. The table is drawn by a small DOM layer under
`ui/`, kept apart so a server or a test can use the rules alone, and the card's
look is decided in one place (`card.ts`) that plain DOM and React both draw
from.

```text
src/
├── card-sounds.ts  the "/card-sounds" entry: the table's card sounds, to mute or hand to a table
├── card.ts       the deck's own design as shapes: one place decides how a card looks
├── cli.ts        the command line as a pure function, with its words in English and Japanese
├── cli-fr.data.ts  the command line's words in French
├── codec.ts      a game as text and back: its table, its seed and every move, played again through the rules
├── computer.ts   the computer player, which sees only what a person at the table sees
├── constants.ts  how long a game lasts, its "size": 200 or 500 points, or a single hand
├── deck.ts       the 108-card deck as short names, and how a card is read
├── element-define.ts  the "/element/define" entry (also "/element-define"): registers <hitotsu-table> by being imported
├── element.ts    the "/element" entry: the <hitotsu-table> class, and defineHitotsuTable()
├── index.ts      the main entry: the rules, the deck, the computer player, the codec, and the table to mount
├── modes/  the ways to play besides the classic deck
│   └── modes.ts   the modes: a deck of wilds only, and a launcher; the colour an all-wild hand opens on, and how many cards the launcher fires
├── random.ts     a seeded source of numbers in [0, 1)
├── react.tsx     the "/react" entry: the card's drawing as React elements
├── rules.ts      the rules and nothing else: deal, list the legal moves, play one, score a hand
├── seat.ts       one seat's view of what it may do, for a table on one device or on several
├── sounds.ts     the recordings, as base64, written by `pnpm sounds` from ./sounds
├── table.ts      what a server needs to run a game whose players each hold their own phone
├── types.ts      the vocabulary of the game: cards, moves, options and a game
├── version.ts    the version, held to package.json by a test
└── ui/  the table that draws and plays a game in plain DOM
    ├── cardSounds.ts  the card sounds: the recordings fetched on the first one played, a made sound if they cannot be
    ├── cloth.ts    the five cloths a table may be laid in
    ├── dom.ts      a few lines of DOM building, so the table needs no framework
    ├── mount.ts    the table itself: mounting it on a page, and the options it takes
    ├── strings.ts  every word the table says, in English and Japanese, which a host page can replace
    ├── strings-fr.ts  the same words in French
    └── style.ts    the table's look, injected once per document
```

Tests sit beside the code they test (`*.test.ts`). `scripts/` builds the demo
and its bilingual documentation and API index; `demo/` supplies the native pages published beside them on GitHub Pages.

## The name / 名前の由来

*Hitotsu* (一つ) is Japanese for "one", the word for a single thing when you
count: "one card" is *hitotsu*. It is said in three beats, *hi-to-tsu*. It is
also the call at this table, made with one card left in your hand, which is
why the game and the package carry it.

## Where it comes from, and where it is used / 成り立ちと利用例

It began as the colour-card game on [Itsutsu](https://itsutsu.com/games/hitotsu),
which uses this package for its rules, its computer player, its tables on
several devices and its cards. The [demo](https://johnmorrisdotca.github.io/hitotsu/)
is the table, set up with a few presses.

### Used by / 利用しているサイト

- [Itsutsu](https://itsutsu.com/games/hitotsu), a site for board and table games, for its rules, its computer player, its tables on several devices and its cards.

Using it somewhere? [Tell us](https://github.com/johnmorrisdotca/hitotsu/issues/new?template=add-my-project.md).

### The family / 関連パッケージ

<!-- family:start (made by scripts/family-readme.mjs from scripts/family-template.mjs; change those, not this) -->
Hitotsu is one of thirty-two packages, each made for the same site, each at
[github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). The code of every one is MIT.

**Games — board**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ): dominoes and Mexican Train. [Demo](https://johnmorrisdotca.github.io/domino/).
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人): five hidden-rank strategy games with pass-the-device play. [Demo](https://johnmorrisdotca.github.io/gunjin/).
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ): one rules engine for abstract board games, from gomoku and Reversi to Go and checkers. [Demo](https://johnmorrisdotca.github.io/narabe/).
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六): backgammon and its variants, with the doubling cube and match play. [Demo](https://johnmorrisdotca.github.io/sugoroku/).
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下): world conquest for two to six, on a map of the real world. [Demo](https://johnmorrisdotca.github.io/tenka/).

**Games — cards & tiles**

- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ): a colour-card shedding game for two to eight, with the house rules people play. [Demo](https://johnmorrisdotca.github.io/hitotsu/).
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ): mahjong tiles drawn as SVG, stacked layouts, and the matching solitaire Awase. [Demo](https://johnmorrisdotca.github.io/jarajara/).
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字): a crossword tile race, in English and Japanese kana. [Demo](https://johnmorrisdotca.github.io/kumimoji/).
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ): a deck of playing cards, card games with computer players, and solitaires. [Demo](https://johnmorrisdotca.github.io/toranpu/).

**Games — puzzles**

- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石): gem and stone matching puzzles: falling triplets, stone collapse, colour chains and gem swap. [Demo](https://johnmorrisdotca.github.io/houseki/).
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷): minesweeper on shaped grids with verified no-guess boards. [Demo](https://johnmorrisdotca.github.io/jirai/).
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり): eight hyper-casual puzzle games, some of them physics: draw a shield, pull pins, cut ropes, slide blocks, pour tubes. [Demo](https://johnmorrisdotca.github.io/karakuri/).
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数): grid number puzzles: Sudoku and its variants, Futoshiki and Skyscrapers. [Demo](https://johnmorrisdotca.github.io/kazu/).
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ): a turning cube for the browser, 2×2 to 7×7, with record solves to replay. [Demo](https://johnmorrisdotca.github.io/kyuubu/).
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮): mazes on squares, hexagons, triangles and circles, made from a seed and drawn through with a finger or the mouse. [Demo](https://johnmorrisdotca.github.io/meikyuu/).
- [Suido](https://github.com/johnmorrisdotca/suido) (水道): a pipe puzzle: turn the pieces until the water reaches every drain. [Demo](https://johnmorrisdotca.github.io/suido/).
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石): peg solitaire with nine boards and seeded solvable challenges. [Demo](https://johnmorrisdotca.github.io/tobiishi/).
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ): a line-joining logic puzzle whose every level has exactly one answer. [Demo](https://johnmorrisdotca.github.io/tsunagi/).

**Games — dice & random**

- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ): dice, with notation, exact odds, real sounds and the dice of many games. [Demo](https://johnmorrisdotca.github.io/korokoro/).
- [Tane](https://github.com/johnmorrisdotca/tane) (種): seeded random numbers and daily seeds, the same in every browser and on every server. [Demo](https://johnmorrisdotca.github.io/tane/).

**Language**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首): find a kanji by the parts it is made of. [Demo](https://johnmorrisdotca.github.io/bushu/).
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し): a drawer of small Japanese text tools: era dates, kanji numerals, readings and sentence difficulty. [Demo](https://johnmorrisdotca.github.io/hikidashi/).
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉): word lists and word-game rules in English, French, German and Japanese. [Demo](https://johnmorrisdotca.github.io/kotoba/).

**Geography & data**

- [address-plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス): parse and format addresses in the United States, Canada, Japan, Australia, France, Germany and the United Kingdom. [Demo](https://johnmorrisdotca.github.io/address-plus/).
- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図): maps of the world and of countries' regions, in English and Japanese, with a quiz and callouts. [Demo](https://johnmorrisdotca.github.io/chizu/).
- [Hata](https://github.com/johnmorrisdotca/hata) (旗): country and regional flags as SVG, at their true proportions and keyed by ISO code. [Demo](https://johnmorrisdotca.github.io/hata/).
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国): countries and their regions, with ISO codes and names in English and Japanese. [Demo](https://johnmorrisdotca.github.io/kuni/).

**Sports**

- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具): sports emblems as SVG: trophies, medals, crests, and the ball and gear of every sport, with optional 3D turning. [Demo](https://johnmorrisdotca.github.io/dougu-sports/).
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場): sports fields, rinks, courts and ballparks drawn to scale as SVG, with each team and the score on them. [Demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/).
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手): sports jerseys, sweaters, kits, caps, helmets and retired-number banners as SVG, front and back, with optional 2.5D turning. [Demo](https://johnmorrisdotca.github.io/senshu-jerseys/).
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦): a sport-agnostic tournament bracket, drawn as SVG, from a list of ties. [Demo](https://johnmorrisdotca.github.io/taisen-brackets/).

**Developer tools**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ): seeded test data and REST APIs for frontend development, with latency and error drills. [Demo](https://spxis.github.io/rest-in-pieces/).


**This package is Hitotsu.** The demos of all thirty-two share one header and footer, so each links the rest.
<!-- family:end -->

## Development / 開発

Biome checks formatting and lint. `pnpm check` also runs strict TypeScript, the
build, Vitest with a V8 coverage floor, and checks the packed package and source
file sizes. CI runs the Playwright demo separately with axe accessibility checks
and Linux desktop Chromium screenshot baselines.

上記のツールで書式と静的解析を確認します。`pnpm check` では、TypeScript の厳格な型検査、ビルド、V8 で測るカバレッジの下限、配布用パッケージとソースファイルのサイズも確認します。CI ではデモのテストを別に実行し、アクセシビリティを検査して、Linux のデスクトップ版 Chromium で撮った画像を比較します。

```sh
pnpm install
pnpm check              # the same package gate as CI
pnpm lint               # Biome formatting and lint checks
pnpm format             # apply formatting and safe lint fixes
pnpm test:coverage      # Vitest and the V8 coverage floor
pnpm site               # build the static demo into ./site
HITOTSU_TEST_PORT=8551 pnpm test:demo  # browser flows, screenshots and axe
pnpm test:cli           # the command line, as a child process
pnpm test:package       # pack it, install the tarball, and use it as published
pnpm test:frameworks    # the framework examples, built from the packed tarball and played
pnpm test:readme        # run every example in this README against the built package
pnpm screenshots:readme # take the README's pictures from the built demo, in light and dark
```

Use the port assigned to your worktree if it differs from 8551. For an intended
visual change, regenerate the baselines using the same Playwright container as CI
and review the PNGs in `e2e/site-quality.demo.mjs-snapshots/`.

```sh
HITOTSU_TEST_PORT=8551 pnpm test:demo e2e/site-quality.demo.mjs --project=chromium-desk --update-snapshots
```

## Contributing / 開発への参加

See [CONTRIBUTING.md](./CONTRIBUTING.md). Please follow the [code of conduct](./CODE_OF_CONDUCT.md). Ideas and pull requests are welcome.

## Changes / 変更履歴

See [CHANGELOG.md](./CHANGELOG.md). The latest release, 1.7.0, puts the table, the card names and the command line in French.

## Licence / ライセンス

The code is [MIT](./LICENSE) © John Morris. The card sounds are Kenney's Casino Audio, which is CC0: [CREDITS.md](./CREDITS.md) says which recordings, where each came from and the day its licence was checked, and the package ships it.
