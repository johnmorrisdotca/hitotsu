---
title: TypeScript and Node
section: how-to
order: 20
description: Use the package's types, and run the rules on a server with no DOM.
---

The package ships its own TypeScript types. The rules are plain functions, so they run the same in Node and in a browser.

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

`@ts-expect-error` is there to show that the compiler refuses the wrong value.

## On a server

A server needs no DOM. It reads what arrives, and plays only the moves the rules allow.

```mjs
// A server runs a game for people on their own phones, and takes a move only if the rules allow it. No DOM, no browser globals.
import { HITOTSU_PARTY, playHitotsu, readTableMove, readTableSetUp, startTable, tableToPlay } from "@johnmorrisdotca/hitotsu";

const setUp = readTableSetUp({ seed: 5, options: HITOTSU_PARTY });
const game = startTable(1, 3, setUp);
// A message that is not a move reads as null; a move is played only if the rules allow it.
const move = readTableMove({ draw: true });
console.log(tableToPlay(game), readTableMove("junk"), playHitotsu(game, move) !== null);
```
