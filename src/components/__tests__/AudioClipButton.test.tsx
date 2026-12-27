import { cleanup, render, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, expect, test, vi } from "@alexgorbatchev/bun-browser-test/runtime";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { AudioClipButton } from "../AudioClipButton.js";
import { AudioPlayer } from "../AudioPlayer.js";
import audio from "../stories/assistant-ui/elements/fixtures/sample.wav?url";
import { factory_silentAudio } from "./fixtures.js";
import "../../../.storybook/preview.css";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function requireAudio(container: HTMLElement): HTMLAudioElement {
  const element = container.querySelector("audio");
  if (!element) throw new Error("Audio element missing");
  return element;
}

test("plays a clip to its end, then offers to play it again", async () => {
  const view = render(<AudioClipButton src={audio} label="clip of Voice 2" captions="data:text/vtt,WEBVTT" />);
  expect(view.container.querySelector("audio")).toBeNull();
  await userEvent.click(view.getByRole("button", { name: "Play clip of Voice 2" }));
  const element = requireAudio(view.container);
  expect(element.querySelector("track")).toHaveAttribute("kind", "captions");
  await waitFor(() => expect(element.paused).toBe(false));
  await waitFor(() => expect(view.getByRole("button", { name: "Play clip of Voice 2" })).toBeVisible(), {
    timeout: 5000,
  });
  expect(view.container.querySelector("audio")).toBeNull();
});

test("stops on the second press and when the button goes away", async () => {
  const view = render(
    <StrictMode>
      <AudioClipButton src={async () => factory_silentAudio(10)} label="clip" />
    </StrictMode>,
  );
  await userEvent.click(view.getByRole("button", { name: "Play clip" }));
  await waitFor(() => expect(requireAudio(view.container).currentTime).toBeGreaterThan(0));
  const first = requireAudio(view.container);
  await userEvent.click(view.getByRole("button", { name: "Stop clip" }));
  expect(first.paused).toBe(true);
  await userEvent.click(view.getByRole("button", { name: "Play clip" }));
  await waitFor(() => expect(requireAudio(view.container).currentTime).toBeGreaterThan(0));
  const second = requireAudio(view.container);
  view.unmount();
  expect(second.paused).toBe(true);
});

test("gets the clip on the first press only and keeps it", async () => {
  const load = vi.fn(async () => factory_silentAudio(10));
  const view = render(<AudioClipButton src={load} label="clip" />);
  expect(load).not.toHaveBeenCalled();
  for (const _ of [1, 2]) {
    await userEvent.click(view.getByRole("button", { name: "Play clip" }));
    await waitFor(() => expect(requireAudio(view.container).currentTime).toBeGreaterThan(0));
    await userEvent.click(view.getByRole("button", { name: "Stop clip" }));
  }
  expect(load).toHaveBeenCalledOnce();
});

test("plays only the stretch asked for", async () => {
  const url = URL.createObjectURL(factory_silentAudio(10));
  try {
    const view = render(<AudioClipButton src={url} label="sample" startMs={4000} durationMs={500} />);
    await userEvent.click(view.getByRole("button", { name: "Play sample" }));
    const element = requireAudio(view.container);
    await waitFor(() => expect(element.currentTime).toBeGreaterThanOrEqual(4));
    await waitFor(() => expect(view.getByRole("button", { name: "Play sample" })).toBeVisible(), { timeout: 5000 });
    expect(element.currentTime).toBeGreaterThanOrEqual(4.5);
    expect(element.currentTime).toBeLessThan(6);
  } finally {
    URL.revokeObjectURL(url);
  }
});

test("one clip plays at a time, whichever component plays it", async () => {
  const url = URL.createObjectURL(factory_silentAudio(10));
  try {
    const view = render(
      <>
        <AudioClipButton src={async () => factory_silentAudio(10)} label="first" />
        <AudioClipButton src={async () => factory_silentAudio(10)} label="second" />
        <AudioPlayer src={url} title="Narration" />
      </>,
    );
    await userEvent.click(view.getByRole("button", { name: "Play first" }));
    await waitFor(() => expect(view.getByRole("button", { name: "Stop first" })).not.toHaveAttribute("aria-busy"));
    await userEvent.click(view.getByRole("button", { name: "Play second" }));
    await waitFor(() => expect(view.getByRole("button", { name: "Play first" })).toBeVisible());
    await waitFor(() => expect(view.getByRole("button", { name: "Stop second" })).not.toHaveAttribute("aria-busy"));
    await userEvent.click(view.getByRole("button", { name: "Play Narration" }));
    await waitFor(() => expect(view.getByRole("button", { name: "Play second" })).toBeVisible());
    await userEvent.click(view.getByRole("button", { name: "Play first" }));
    await waitFor(() => expect(view.getByRole("button", { name: "Play Narration" })).toBeVisible());
  } finally {
    URL.revokeObjectURL(url);
  }
});

test("says why a clip did not play and plays it on another press", async () => {
  let attempts = 0;
  const load = async (): Promise<Blob> => {
    attempts += 1;
    if (attempts === 1) throw new Error("503");
    return factory_silentAudio(10);
  };
  const view = render(
    <AudioClipButton
      src={load}
      label="clip"
      errorMessage={(error) => `No clip: ${error instanceof Error ? error.message : "unknown"}`}
    />,
  );
  await userEvent.click(view.getByRole("button", { name: "Play clip" }));
  expect(await view.findByRole("alert")).toHaveTextContent("No clip: 503");
  await userEvent.click(view.getByRole("button", { name: "Play clip" }));
  await waitFor(() => expect(view.getByRole("button", { name: "Stop clip" })).not.toHaveAttribute("aria-busy"));
  expect(view.queryByRole("alert")).toBeNull();
});

test("reports a file the browser cannot play", async () => {
  const view = render(<AudioClipButton src="data:audio/mpeg;base64,broken" label="clip" />);
  await userEvent.click(view.getByRole("button", { name: "Play clip" }));
  expect(await view.findByRole("alert")).toHaveTextContent("Couldn't load the audio. Press play to try again.");
  expect(view.getByRole("button", { name: "Play clip" })).toBeEnabled();
});

test("a failure that arrives after the clip was stopped is not shown", async () => {
  const pending: { reject?: (error: Error) => void } = {};
  const view = render(
    <AudioClipButton src={() => new Promise((_resolve, reject) => (pending.reject = reject))} label="clip" />,
  );
  await userEvent.click(view.getByRole("button", { name: "Play clip" }));
  await userEvent.click(view.getByRole("button", { name: "Stop clip" }));
  pending.reject?.(new Error("late"));
  await new Promise((resolve) => requestAnimationFrame(resolve));
  expect(view.queryByRole("alert")).toBeNull();
});

test("another clip in the same button starts out stopped", async () => {
  const first = URL.createObjectURL(factory_silentAudio(10));
  try {
    const view = render(<AudioClipButton src={first} label="clip" />);
    await userEvent.click(view.getByRole("button", { name: "Play clip" }));
    const element = requireAudio(view.container);
    await waitFor(() => expect(element.paused).toBe(false));
    view.rerender(<AudioClipButton src={audio} label="clip" />);
    expect(view.getByRole("button", { name: "Play clip" })).toBeVisible();
    expect(element.paused).toBe(true);
  } finally {
    URL.revokeObjectURL(first);
  }
});

test("AudioPlayer says that the browser blocked playback and recovers", async () => {
  const play = vi
    .spyOn(HTMLMediaElement.prototype, "play")
    .mockRejectedValueOnce(new DOMException("play() is not allowed", "NotAllowedError"));
  const view = render(<AudioPlayer src={audio} title="Narration" captions="data:text/vtt,WEBVTT" />);
  await userEvent.click(view.getByRole("button", { name: "Play Narration" }));
  expect(await view.findByRole("alert")).toHaveTextContent("The browser blocked playback. Press play again.");
  await userEvent.click(view.getByRole("button", { name: "Play Narration" }));
  await waitFor(() => expect(view.queryByRole("alert")).toBeNull());
  expect(play).toHaveBeenCalledTimes(2);
});
