// @vitest-environment jsdom

import { fireEvent, within } from "@testing-library/dom";
import { afterEach, expect, it, vi } from "vitest";
import { defineHitotsuTable, HitotsuTableElement } from "./element.ts";
import type { HitotsuGame } from "./types.ts";

defineHitotsuTable();

afterEach(() => {
  document.body.replaceChildren();
  vi.useRealTimers();
});

it("publishes anonymous move events and keeps private names in the native callback", async () => {
  vi.useFakeTimers();
  const table = document.createElement("hitotsu-table") as HitotsuTableElement;
  const onLoad = vi.fn();
  const onMove = vi.fn<(game: HitotsuGame) => void>();
  const receiveMove = vi.fn();
  table.addEventListener("hitotsu-load", onLoad);
  table.addEventListener("hitotsu-move", receiveMove);
  table.options = { players: ["Anne", "Ben", "Chie", "Daichi"], computerMs: 10, onMove };
  table.seed = 42;
  document.body.append(table);

  expect(onLoad.mock.calls[0]?.[0].detail).toEqual({ seed: 42, points: 1, players: 4 });
  const before = table.table;
  const labels = within(table);
  fireEvent.click(labels.getByRole("button", { name: /left to draw.*Draw/ }));
  expect(onMove.mock.lastCall?.[0].players).toEqual(["Anne", "Ben", "Chie", "Daichi"]);
  expect(receiveMove.mock.lastCall?.[0].detail.players).toEqual(["Seat 1", "Seat 2", "Seat 3", "Seat 4"]);
  expect(table.game?.moves).toEqual([{ draw: true }]);

  table.lang = "ja";
  table.cloth = "red";
  await Promise.resolve();
  expect(table.table).toBe(before);
  expect(table.game?.moves).toEqual([{ draw: true }]);
  expect(labels.getByText("場のカード")).toBeDefined();
  expect(table.querySelector(".ht-root")?.getAttribute("data-cloth")).toBe("red");
  fireEvent.click(labels.getByRole("button", { name: "持っておく" }));
  expect(table.game?.toPlay).toBe(1);

  onMove.mockClear();
  table.remove();
  await vi.runAllTimersAsync();
  expect(table.game).toBeNull();
  expect(onMove).not.toHaveBeenCalled();
});

it("recovers from an invalid match size and restores the host's label and width", async () => {
  const table = new HitotsuTableElement();
  const onError = vi.fn();
  table.addEventListener("hitotsu-error", onError);
  table.seed = "42";
  table.computers = 1;
  table.points = 999;
  table.style.width = "60%";
  table.width = 480;
  table.setAttribute("aria-label", "Original label");
  table.label = "Practice table";
  document.body.append(table);

  expect(table.game).toBeNull();
  expect(onError.mock.lastCall?.[0].detail.message).toMatch(/1, 200 or 500/);
  expect(within(table).getByRole("status").textContent).toMatch(/1, 200 or 500/);
  expect(table.getAttribute("aria-label")).toBe("Practice table");
  expect(table.style.width).toBe("480px");

  table.points = 200;
  table.label = null;
  table.width = null;
  await Promise.resolve();
  expect(table.game?.size).toBe(200);
  expect(table.game?.players).toHaveLength(2);
  expect(table.style.width).toBe("60%");
  expect(table.getAttribute("aria-label")).toBe("Original label");
  expect(table.getAttribute("role")).toBeNull();
  const hand = table.game?.hands;
  table.deal();
  expect(table.game?.hands).toEqual(hand);
  expect(table.game?.moves).toEqual([]);
});
