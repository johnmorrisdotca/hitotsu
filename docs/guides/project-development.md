---
title: Project development / パッケージの開発
section: explanation
order: 10
description: See supported runtimes, plans, source layout, and development commands. / 対応環境、今後の予定、ソースの構成、開発用のコマンドを確認できます。
---

## Browser support / 対応ブラウザー

Any browser from the last few years: the core and the table need ES2020, and
the table CSS custom properties and `aspect-ratio` (Chrome and Edge 88,
Firefox 89, Safari 15). The demo's tests run in Chromium and WebKit, Safari's
engine. The core has no DOM and no platform needs at all, so it runs the same
in Node, Deno, Bun, a worker or a server function; the package is tested in
Node 22 and 24, on Linux, macOS and Windows, installed from the tarball npm
makes.

ここ数年のブラウザーなら動きます。コアとテーブルには ES2020 が必要で、テーブルにはさらに CSS カスタムプロパティと `aspect-ratio` が必要です（Chrome と Edge は88以降、Firefox は89以降、Safari は15以降）。デモは Chromium と Safari のエンジンである WebKit でテストしています。コアは DOM や特定の環境に頼らず、Node、Deno、Bun、ワーカー、サーバー関数で同じように動きます。配布用の tarball からインストールしたパッケージを、Linux、macOS、Windows の Node 22 と24でテストしています。

## Roadmap / 今後の予定

- More house rules: seven-card Draw and other bigger draw cards, and
  forced play

  ハウスルールを増やす予定です。7枚引くカードのような引く枚数の多いドローカードや、出せるカードがあれば必ず出すルールなどを考えています。
- A second computer player that counts cards

  カードを数える別のコンピュータープレイヤーを予定しています。
- A deal animation

  カードを配るアニメーションを予定しています。
- Another language: a table of your own works today, and a real one is a
  native reader's to write

  ほかの言語も予定しています。今でも自分で文言の一覧を渡せます。正式に追加する文言は、その言語を母語とする方に書いてもらいます。

Ideas and pull requests are welcome.

アイデアやプルリクエストを歓迎します。

## Architecture / 構成

The rules, the computer player and the saved-game format are plain functions
over plain data with no DOM and no dependency: a game is a value, and every
move returns the next one. The table is drawn by a small DOM layer under
`ui/`, kept apart so a server or a test can use the rules alone, and the card's
look is decided in one place (`card.ts`) that plain DOM and React both draw
from.

ルール、コンピューター、ゲームの保存形式は、単純なデータを扱う関数でできており、DOM も依存関係もありません。ゲームは一つの値で、手を打つたびに次の値が返ります。テーブルは `ui/` にある小さな DOM の処理で描画します。サーバーやテストがルールだけを使えるように分けてあります。カードの見た目は `card.ts` にまとめてあり、DOM を直接使う場合も React も、そこから描画します。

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

テスト（`*.test.ts`）は対象のコードと同じ場所にあります。`scripts/` でデモ、英語と日本語のドキュメント、API 索引を生成し、`demo/` にはそれらと一緒に GitHub Pages で公開するページがあります。

## Development / 開発

Biome checks formatting and lint. `pnpm check` also runs strict TypeScript, the
build, Vitest with a V8 coverage floor, and checks the packed package and source
file sizes. CI runs the Playwright demo separately with axe accessibility checks
and Linux desktop Chromium screenshot baselines.

Biome で書式と静的解析を確認します。`pnpm check` では、TypeScript の厳格な型検査、ビルド、V8 で測るカバレッジの下限、配布用パッケージとソースファイルのサイズも確認します。CI ではデモのテストを別に実行し、アクセシビリティを検査して、Linux のデスクトップ版 Chromium で撮った画像を比較します。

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
pnpm test:readme        # run the README's and the recipe guide's examples against the built package
pnpm screenshots:readme # take the README's pictures from the built demo, in light and dark
```

Use the port assigned to your worktree if it differs from 8551. For an intended
visual change, regenerate the baselines using the same Playwright container as CI
and review the PNGs in `e2e/site-quality.demo.mjs-snapshots/`.

作業ツリーに割り当てられたポートが8551と異なる場合は、割り当てられた番号を使います。画面を意図して変えた場合は、CI と同じブラウザーテスト用コンテナーで比較用画像を作り直し、`e2e/site-quality.demo.mjs-snapshots/` の PNG を確認してください。

```sh
HITOTSU_TEST_PORT=8551 pnpm test:demo e2e/site-quality.demo.mjs --project=chromium-desk --update-snapshots
```
