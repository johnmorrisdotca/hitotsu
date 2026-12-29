import { expect, it } from "vitest";
import {
  callMatters,
  HITOTSU_CLASSIC,
  HITOTSU_PARTY,
  movesFor,
  playableFor,
  quickMove,
  startHitotsu,
} from "./index.ts";

it("offers each playable card once, and waits for a colour before a wild can be played", () => {
  const game = startHitotsu(1, ["Aki", "Ben", "Chie", "Daichi"], 42, HITOTSU_CLASSIC)!;
  expect(playableFor(game, 0)).toEqual(["B00", "BD0", "WF2"]);
  expect(quickMove(game, 0, "B00", false)).toEqual({ play: "B00" });
  expect(quickMove(game, 0, "WF2", false)).toBeNull();
  expect(movesFor(game, 1)).toEqual([]);
});

it("uses the call only for the card that leaves one in hand", () => {
  const game = {
    ...startHitotsu(1, ["Aki", "Ben"], 42, { ...HITOTSU_CLASSIC, mode: "ruthless" })!,
    colour: "R" as const,
    discard: ["R90"],
    hands: [["RK0", "R10", "Y20"], ["G10"]],
  };
  expect(callMatters(game, 0)).toBe(true);
  expect(quickMove(game, 0, "RK0", true)).toEqual({ play: "RK0", call: true });
  expect(quickMove(game, 0, "R10", true)).toEqual({ play: "R10" });
});

it("lets only the seat holding the matching card jump in with its chosen last-card call", () => {
  const game = {
    ...startHitotsu(1, ["Aki", "Ben", "Chie"], 42, HITOTSU_PARTY)!,
    toPlay: 1,
    colour: "R" as const,
    discard: ["RS0"],
    hands: [
      ["RS1", "R10"],
      ["R20", "B20"],
      ["B30", "G30"],
    ],
  };
  expect(movesFor(game, 2)).toEqual([]);
  expect(playableFor(game, 0)).toEqual(["RS1"]);
  expect(callMatters(game, 0)).toBe(true);
  expect(quickMove(game, 0, "RS1", true)).toEqual({ jump: "RS1", seat: 0, call: true });
  expect(quickMove(game, 0, "RS1", false)).toEqual({ jump: "RS1", seat: 0 });
});
