import { HITOTSU_PARTY, type HitotsuGame, hitotsuMoves, startHitotsu } from "@johnmorrisdotca/hitotsu";

const start = startHitotsu(1, ["Ann", "Ben", "Cy"], 42, HITOTSU_PARTY);
if (start === null) throw new Error("Unsupported setup");
const game: HitotsuGame = start;
console.log(hitotsuMoves(game).length > 0, game.seed);

// @ts-expect-error a seed is a number, not a string
const wrong: string = game.seed;
console.log(typeof wrong);
