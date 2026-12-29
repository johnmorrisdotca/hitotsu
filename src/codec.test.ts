import { expect, it } from "vitest";
import { decodeHitotsu, encodeHitotsu, HITOTSU_CLASSIC, readHitotsuMove, startHitotsu } from "./index.ts";

it("restores an older save with the original house rules and discards any supplied hands", () => {
  const game = startHitotsu(200, ["Aki", "Ben"], 42, HITOTSU_CLASSIC, [false, true])!;
  const { finishOnNumber: _finish, mode: _mode, ...oldOptions } = game.options;
  const legacy = { ...JSON.parse(encodeHitotsu(game)), options: oldOptions, hands: [["WF0"], []], scores: [200, 0] };
  expect(decodeHitotsu(JSON.stringify(legacy))).toEqual(game);
});

it.each([
  { v: 2 },
  { g: "another-game" },
  { size: "200" },
  { seed: 3.5 },
  { players: ["Aki", 2] },
  { computers: [true] },
  { computers: [false, "true"] },
  { options: { ...HITOTSU_CLASSIC, wildFour: "forbidden" } },
  { moves: [{ jump: "R50", seat: 8 }] },
])("rejects a damaged or unsupported save with %j", (changes) => {
  const game = startHitotsu(200, ["Aki", "Ben"], 42, HITOTSU_CLASSIC, [false, true])!;
  expect(decodeHitotsu(JSON.stringify({ ...JSON.parse(encodeHitotsu(game)), ...changes }))).toBeNull();
});

it("reads a jump's recognised fields and rejects invalid choices from the wire", () => {
  expect(readHitotsuMove({ jump: "R70", seat: 1, swap: 0, call: false, sender: "Aki" })).toEqual({
    jump: "R70",
    seat: 1,
    swap: 0,
    call: false,
  });
  expect(readHitotsuMove({ jump: "R70", seat: 1, swap: -1 })).toBeNull();
  expect(readHitotsuMove({ play: "WF2", colour: "B", call: "true" })).toBeNull();
  expect(readHitotsuMove({ play: "WC0d", colour: "P" })).toEqual({ play: "WC0d", colour: "P" });
  expect(readHitotsuMove({ play: "WC0d", colour: "R" })).toBeNull();
  expect(readHitotsuMove({ play: "WN0l", colour: "P" })).toBeNull();
});
