import { expect, it, vi } from "vitest";
import { createCardSounds, MOST_SOUNDS_AT_ONCE, soundTimes } from "./card-sounds.ts";

function audioFixture() {
  const start = vi.fn<(at: number) => void>();
  const close = vi.fn(async () => undefined);
  const gains: { value: number }[] = [];
  const decode = vi.fn(async (_bytes: ArrayBuffer) => ({}));
  const buffer = vi.fn((_channels: number, length: number) => ({ getChannelData: () => new Float32Array(length) }));
  const resume = vi.fn();

  class TestAudioContext {
    state: AudioContextState = "suspended";
    currentTime = 20;
    sampleRate = 1_000;
    destination = {};
    createGain() {
      const gain = { value: 0 };
      gains.push(gain);
      return { gain, connect: vi.fn() };
    }
    createBufferSource() {
      return { buffer: null, playbackRate: { value: 1 }, start, connect: vi.fn() };
    }
    createBiquadFilter() {
      return { type: "", frequency: { value: 0 }, Q: { value: 0 }, connect: vi.fn() };
    }
    async resume() {
      resume();
      this.state = "running";
    }
    createBuffer = buffer;
    decodeAudioData = decode;
    close = close;
  }

  return { Context: TestAudioContext as unknown as typeof AudioContext, start, close, gains, decode, buffer, resume };
}

it("loads recordings on the first audible play and keeps the requested spacing and volume", async () => {
  const audio = audioFixture();
  const load = vi.fn(async () => ({ CARD_SOUND_DATA: { "deal-1": "AQID" } }));
  const sounds = createCardSounds({ window: { AudioContext: audio.Context }, load, volume: 2, muted: true });

  sounds.play("deal");
  expect(load).not.toHaveBeenCalled();
  expect(audio.gains).toEqual([]);
  expect(sounds.muted).toBe(true);
  sounds.setMuted(false);
  sounds.play("deal", { count: 3, delay: 100, gap: 200 });
  await vi.waitFor(() => expect(audio.start).toHaveBeenCalledTimes(3));
  expect(audio.start.mock.calls).toEqual([[20.1], [20.3], [20.5]]);
  expect(audio.resume).toHaveBeenCalledTimes(1);
  expect(load).toHaveBeenCalledTimes(1);
  expect([...new Uint8Array(audio.decode.mock.lastCall?.[0] ?? new ArrayBuffer(0))]).toEqual([1, 2, 3]);
  expect(audio.gains[0]?.value).toBe(1);

  sounds.volume = -1;
  expect(sounds.volume).toBe(0);
  expect(audio.gains[0]?.value).toBe(0);
  await expect(sounds.load()).resolves.toBe(true);
  expect(load).toHaveBeenCalledTimes(1);
  sounds.close();
  sounds.play("deal");
  await expect(sounds.load()).resolves.toBe(false);
  expect(audio.close).toHaveBeenCalledTimes(1);
  expect(audio.start).toHaveBeenCalledTimes(3);
});

it("uses synthesized card sounds when decoding fails, even through the prefixed audio context", async () => {
  const audio = audioFixture();
  audio.decode.mockRejectedValueOnce(new Error("Unsupported recording"));
  const sounds = createCardSounds({
    window: { webkitAudioContext: audio.Context },
    load: async () => ({ CARD_SOUND_DATA: { "flip-1": "AA==" } }),
  });

  await expect(sounds.load()).resolves.toBe(false);
  sounds.play("flip");
  await vi.waitFor(() => expect(audio.start).toHaveBeenCalledTimes(2));
  expect(audio.buffer.mock.calls).toEqual([
    [1, 35, 1_000],
    [1, 35, 1_000],
  ]);
  const first = audio.start.mock.calls[0]?.[0];
  const second = audio.start.mock.calls[1]?.[0];
  expect(first).toBeGreaterThanOrEqual(20);
  expect(second).toBeGreaterThan(first ?? 20);
  sounds.close();
});

it("plays silently without an audio context and caps a long deal without shortening it", async () => {
  const load = vi.fn();
  const sounds = createCardSounds({ window: null, load });
  sounds.play("shuffle");
  await expect(sounds.load()).resolves.toBe(false);
  expect(load).not.toHaveBeenCalled();
  const times = soundTimes(13, 100);
  expect(times).toHaveLength(MOST_SOUNDS_AT_ONCE);
  expect(times[0]).toBe(0);
  expect(times.at(-1)).toBe(1_200);
});
