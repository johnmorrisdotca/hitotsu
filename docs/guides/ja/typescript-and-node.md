---
title: TypeScript と Node
section: how-to
order: 20
description: パッケージの型を使い、DOM のないサーバーでルールを動かします。
---

TypeScript の型定義はパッケージに含まれています。ルールは純粋関数なので、Node でもブラウザーでも同じように動きます。

```ts
import { HITOTSU_PARTY, type HitotsuGame, hitotsuMoves, startHitotsu } from "@johnmorrisdotca/hitotsu";

const start = startHitotsu(1, ["Ann", "Ben", "Cy"], 42, HITOTSU_PARTY);
if (start === null) throw new Error("Unsupported setup");
const game: HitotsuGame = start;
console.log(hitotsuMoves(game).length > 0, game.seed);

// @ts-expect-error a seed is a number, not a string
const wrong: string = game.seed;
console.log(typeof wrong);
```

`@ts-expect-error` は、間違った値をコンパイラーが受け付けないことを示すためのものです。

## サーバーで使う

サーバーに DOM は要りません。受け取ったデータを確かめ、ルールで認められる手だけを進めます。

```mjs
// A server runs a game for people on their own phones, and takes a move only if the rules allow it. No DOM, no browser globals.
import { HITOTSU_PARTY, playHitotsu, readTableMove, readTableSetUp, startTable, tableToPlay } from "@johnmorrisdotca/hitotsu";

const setUp = readTableSetUp({ seed: 5, options: HITOTSU_PARTY });
const game = startTable(1, 3, setUp);
// A message that is not a move reads as null; a move is played only if the rules allow it.
const move = readTableMove({ draw: true });
console.log(tableToPlay(game), readTableMove("junk"), playHitotsu(game, move) !== null);
```
