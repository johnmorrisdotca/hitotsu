import { HITOTSU_CHALLENGE_LOST } from "../constants.ts";
import { colourOf, reshuffledHitotsu, sortHitotsu } from "../deck.ts";
import type { HitotsuCard, HitotsuGame } from "../types.ts";
import { hitotsuLaunch } from "./modes.ts";

/** The seat `steps` along from this one, in the direction of play. */
export function along(game: HitotsuGame, seat: number, steps: number): number {
  const count = game.players.length;
  let next = seat;
  for (let left = Math.abs(steps); left > 0; left -= 1) {
    do {
      next = (next + game.direction * Math.sign(steps) + count) % count;
    } while (game.eliminated?.includes(next));
  }
  return next;
}

/** One card off the stock into a seat's hand, turning the discards under the top card over first if the stock is empty; null when there is none. */
export function takeOne(game: HitotsuGame, seat: number): { game: HitotsuGame; card: HitotsuCard } | null {
  let { stock, discard, turnovers } = game;
  if (stock.length === 0) {
    if (discard.length <= 1) return null;
    turnovers += 1;
    stock = reshuffledHitotsu(discard.slice(0, -1), game.seed, 1000 * (game.hand + 1) + turnovers);
    discard = discard.slice(-1);
  }
  const [card, ...rest] = stock;
  if (card === undefined) return null;
  const hands = game.hands.map((hand, at) => (at === seat ? sortHitotsu([...hand, card]) : hand));
  return { game: { ...game, hands, stock: rest, discard, turnovers }, card };
}

/** A seat takes this many cards, or as many as are left. */
export function drawInto(game: HitotsuGame, seat: number, count: number): HitotsuGame {
  let state = game;
  for (let taken = 0; taken < count; taken += 1) {
    if (game.options.mode === "ruthless" && state.hands[seat]!.length >= 25) break;
    const got = takeOne(state, seat);
    if (got === null) break;
    state = got.game;
  }
  return state;
}

const drawSizes = { A: 1, D: 2, N: 2, F: 4, L: 4, J: 4, H: 5, U: 6, Z: 10 };

export function drawSize(face: string): number {
  return drawSizes[face as keyof typeof drawSizes] ?? 0;
}

export function drawIntoColour(game: HitotsuGame, seat: number): HitotsuGame {
  let state = game;
  while (true) {
    const got = takeOne(state, seat);
    if (got === null) break;
    state = got.game;
    if (colourOf(got.card) === game.colour || (game.options.mode === "ruthless" && state.hands[seat]!.length >= 25))
      break;
  }
  return state;
}

export function drawCardPlayed(game: HitotsuGame, seat: number, face: string, bluffed: boolean): HitotsuGame {
  const { mode, stacking, wildFour } = game.options;
  const pending = game.pending + drawSize(face);
  const next = along(game, seat, 1);
  const pendingFace = face as HitotsuGame["pendingFace"];
  if (
    wildFour === "challenge" &&
    game.pending === 0 &&
    ((face === "F" && mode === "classic") || (mode === "flip" && (face === "N" || face === "C")))
  ) {
    return { ...game, pending, pendingFace, challenge: { by: seat, bluffed }, toPlay: next };
  }
  if (face === "C" || face === "Q") {
    const drew = drawIntoColour(game, next);
    const count = drew.hands[next]!.length - game.hands[next]!.length;
    return { ...drew, toPlay: along(drew, seat, 2), news: [...drew.news, { kind: "took", seat: next, count }] };
  }
  if (mode === "ruthless" || (stacking !== "off" && mode !== "launcher"))
    return { ...game, pending, pendingFace, challenge: null, toPlay: next };
  const fired =
    mode === "launcher"
      ? hitotsuLaunch(game.seed, game.moves.length, face === "D" ? 2 : 4, face === "D" ? 6 : 10)
      : pending;
  const drew = drawInto({ ...game, pending: 0, pendingFace: null, challenge: null }, next, fired);
  return { ...drew, toPlay: along(drew, seat, 2), news: [...drew.news, { kind: "took", seat: next, count: fired }] };
}

/** The draw waiting is taken, and the turn is lost. */
export function takeDraw(game: HitotsuGame, seat: number): HitotsuGame {
  const base: HitotsuGame = { ...game, pending: 0, pendingFace: null, challenge: null, news: [] };
  const drew = game.pendingFace === "C" ? drawIntoColour(base, seat) : drawInto(base, seat, game.pending);
  const count =
    game.pendingFace === "C" || game.options.mode === "ruthless"
      ? drew.hands[seat]!.length - game.hands[seat]!.length
      : game.pending;
  return { ...drew, toPlay: along(drew, seat, 1), news: [{ kind: "took", seat, count }] };
}

/** A successful challenge sends the draw back. An unsuccessful one adds two cards. */
export function challengeDraw(game: HitotsuGame, seat: number): HitotsuGame {
  const { by, bluffed } = game.challenge!;
  const base: HitotsuGame = { ...game, pending: 0, pendingFace: null, challenge: null, news: [] };
  if (game.pendingFace === "C") {
    const victim = bluffed ? by : seat;
    const drew = drawInto(drawIntoColour(base, victim), victim, bluffed ? 0 : 2);
    return {
      ...drew,
      toPlay: bluffed ? seat : along(drew, seat, 1),
      news: [
        { kind: "challenge", seat, by, guilty: bluffed },
        { kind: "took", seat: victim, count: drew.hands[victim]!.length - game.hands[victim]!.length },
      ],
    };
  }
  if (bluffed) {
    const drew = drawInto(base, by, game.pending);
    return {
      ...drew,
      toPlay: seat,
      news: [
        { kind: "challenge", seat, by, guilty: true },
        { kind: "took", seat: by, count: game.pending },
      ],
    };
  }
  const count = game.pending + HITOTSU_CHALLENGE_LOST - 4;
  const drew = drawInto(base, seat, count);
  return {
    ...drew,
    toPlay: along(drew, seat, 1),
    news: [
      { kind: "challenge", seat, by, guilty: false },
      { kind: "took", seat, count },
    ],
  };
}
