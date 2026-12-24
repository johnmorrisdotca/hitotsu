---
title: API overview / API の概要
section: explanation
order: 8
description: Find the functions for the rules, the deck, and the table. / ルール、デッキ、テーブルの関数を確認できます。
---

## Keeping a game / ゲームの保存

A game is its set-up, a seed and its moves, kept as one line of text:
`encodeHitotsu(game)` and `decodeHitotsu(text)`. Reading it back plays every
move again through the rules, so a saved game can never hold a position the
rules would not reach, and a game that was changed by hand reads as `null`.
`readHitotsuOptions` and `readHitotsuMove` check what arrives over the wire,
and the table functions under the API below run a game on several devices.

ゲームの設定、シード、手順は、`encodeHitotsu(game)` と `decodeHitotsu(text)` で1行のテキストに保存したり読み込んだりできます。読み込むときにすべての手をルールどおりに再現するので、ルール上あり得ない局面は保存データに入らず、手作業で書き換えた保存データは `null` になります。`readHitotsuOptions` と `readHitotsuMove` は通信で受け取ったデータを確かめ、下の API にあるテーブル用の関数で複数の端末から遊べます。

## API / API リファレンス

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

`hitotsuCardShapes` でカードのデザインを一か所に定義し、`hitotsuCardSvg`、テーブル、React の `HitotsuCardDrawing` がそのデザインを描きます。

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
