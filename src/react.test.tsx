// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { HitotsuCardImage, HitotsuTable } from "./react.tsx";

afterEach(cleanup);

it("plays a wild through the colour buttons and calls the current React callback", async () => {
  const user = userEvent.setup();
  const onReady = vi.fn();
  const before = vi.fn();
  const after = vi.fn();
  const options = { seed: 42, computerMs: 60_000, "aria-label": "Game night", role: "group", cloth: "blue" } as const;
  const view = render(<HitotsuTable {...options} onMove={before} onReady={onReady} />);
  const group = screen.getByRole("group", { name: "Game night" });
  expect(group.querySelector(".ht-root")?.getAttribute("data-cloth")).toBe("blue");
  expect(group.hasAttribute("cloth")).toBe(false);
  expect(screen.getByRole("img", { name: "blue nine" })).toBeDefined();
  expect(screen.getByRole("button", { name: /left to draw.*Draw/ })).toBeDefined();

  await user.click(screen.getByRole("button", { name: "wild draw four" }));
  expect(before).not.toHaveBeenCalled();
  view.rerender(<HitotsuTable {...options} onMove={after} onReady={onReady} />);
  await user.click(screen.getByRole("button", { name: "green" }));

  expect(onReady).toHaveBeenCalledTimes(1);
  expect(before).not.toHaveBeenCalled();
  expect(after).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ seed: 42, colour: "G", moves: [{ play: "WF2", colour: "G" }] }),
  );
  expect(screen.getByRole("img", { name: "wild draw four" })).toBeDefined();
});

it("draws a face, a called colour, and the back inside the host's SVG", () => {
  const { container, rerender } = render(<HitotsuCardImage card="WF0" called="B" width={80} />);
  const svg = container.querySelector("svg");
  expect(svg?.getAttribute("viewBox")).toBe("0 0 100 140");
  expect(svg?.getAttribute("width")).toBe("80");
  expect(svg?.getAttribute("aria-hidden")).toBe("true");
  expect(svg?.querySelector("circle[cy='118']")?.getAttribute("fill")).toBe("#2a5ea8");
  expect(svg?.querySelector("text")?.textContent).toBe("+4");
  rerender(<HitotsuCardImage card={null} width={80} />);
  expect(svg?.querySelector("circle[cy='118']")).toBeNull();
  expect(svg?.querySelector("text")?.textContent).toBe("一つ");
});
