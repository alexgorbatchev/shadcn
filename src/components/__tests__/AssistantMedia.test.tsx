import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { AudioPlayer } from "../AudioPlayer.js";
import { VideoPlayer } from "../assistant-ui/elements/VideoPlayer.js";
import { File as AssistantFile } from "../assistant-ui/elements/File.js";
import { AudioSourceFixture } from "../stories/assistant-ui/elements/helpers.js";
import audio from "../stories/assistant-ui/elements/fixtures/sample.wav?url";
import video from "../stories/assistant-ui/elements/fixtures/sample.webm?url";
import "../../../.storybook/preview.css";

afterEach(cleanup);

test("plays, pauses and seeks audio through trusted browser input", async () => {
  const view = render(<AudioPlayer src={audio} title="Narration" />);
  const media = view.container.querySelector("audio");
  if (!media) throw new Error("Audio element missing");
  await waitFor(() => expect(media.readyState).toBeGreaterThanOrEqual(1));
  await userEvent.click(view.getByRole("button", { name: "Play Narration" }));
  await waitFor(() => expect(media.paused).toBe(false));
  await userEvent.click(view.getByRole("button", { name: "Pause Narration" }));
  await waitFor(() => expect(media.paused).toBe(true));
  const track = view.container.querySelector('[data-slot="slider-track"]');
  if (!track) throw new Error("Seek track missing");
  // The three-second clip, pressed in the middle of its track.
  await userEvent.click(track);
  await waitFor(() => expect(Math.abs(media.currentTime - 1.5)).toBeLessThanOrEqual(0.1));
  const pressed = media.currentTime;
  expect(view.getByRole("slider", { name: "Seek" })).toHaveFocus();
  await userEvent.keyboard("{ArrowRight}");
  expect(media.currentTime).toBeGreaterThan(pressed);
});

test("recovers audio after a source error and pauses when its source changes", async () => {
  const view = render(<AudioSourceFixture />);
  expect(await view.findByRole("alert")).toHaveTextContent("Couldn't load the audio. Press play to try again.");
  await userEvent.click(view.getByRole("button", { name: "Load valid audio" }));
  await waitFor(() => expect(view.queryByRole("alert")).not.toBeInTheDocument());
  expect(view.getByText("Audio")).toBeVisible();
  expect(view.container.querySelector("img")).toHaveAttribute("alt", "");
  await userEvent.click(view.getByRole("button", { name: "Play audio" }));
  await waitFor(() => expect(view.getByRole("button", { name: "Pause audio" })).toBeVisible());
  await userEvent.click(view.getByRole("button", { name: "Change audio source" }));
  await waitFor(() => expect(view.getByRole("button", { name: "Play audio" })).toBeVisible());
  expect(view.getByRole("slider", { name: "Seek" })).toHaveValue("0");
});

test("plays audio attachments through their actual media renderer", async () => {
  const view = render(
    <AssistantFile
      type="file"
      data={new URL(audio, import.meta.url).href}
      mimeType="audio/wav"
      filename="voice.wav"
      sourceType="url"
      status={{ type: "complete" }}
    />,
  );
  await userEvent.click(view.getByRole("button", { name: "Play voice.wav" }));
  await waitFor(() => expect(view.getByRole("button", { name: "Pause voice.wav" })).toBeVisible());
  await userEvent.click(view.getByRole("button", { name: "Pause voice.wav" }));
  expect(view.getByRole("link", { name: "Download voice.wav" })).toHaveAttribute(
    "href",
    new URL(audio, import.meta.url).href,
  );
});

test("plays and pauses the native video control with browser activation", async () => {
  const view = render(<VideoPlayer src={video} title="Test pattern" />);
  const media = view.container.querySelector("video");
  if (!media) throw new Error("Video element missing");
  await waitFor(() => expect(media.readyState).toBeGreaterThanOrEqual(1));
  expect(media.controls).toBe(true);
  expect(media.duration).toBeCloseTo(2);
  expect(await view.findByText("0:02")).toBeVisible();
  await userEvent.click(media);
  await media.play();
  expect(media.paused).toBe(false);
  media.pause();
  expect(media.paused).toBe(true);
});

test("reports a native playback wait and clears it when video data arrives", async () => {
  const source = new MediaSource();
  const url = URL.createObjectURL(source);
  try {
    const view = render(<VideoPlayer src={url} title="Test pattern" />);
    const media = view.getByLabelText("Test pattern");
    if (!(media instanceof HTMLVideoElement)) throw new Error("Video element missing");
    const data = await (await fetch(video)).arrayBuffer();
    await waitFor(() => expect(source.readyState).toBe("open"));
    const buffer = source.addSourceBuffer('video/webm; codecs="vp8"');
    buffer.appendBuffer(data);
    await waitFor(() => expect(buffer.updating).toBe(false));
    await waitFor(() => expect(media.readyState).toBeGreaterThanOrEqual(HTMLMediaElement.HAVE_FUTURE_DATA));
    source.duration = 10;
    await userEvent.click(media);
    await media.play();
    await waitFor(() => expect(media.readyState).toBeLessThan(HTMLMediaElement.HAVE_FUTURE_DATA), { timeout: 4000 });
    expect(media.paused).toBe(false);
    await waitFor(() => expect(view.getByRole("status")).toHaveTextContent("Buffering video"));

    buffer.timestampOffset = media.buffered.end(0);
    buffer.appendBuffer(data);
    await waitFor(() => expect(view.getByRole("status")).toBeEmptyDOMElement());
    await waitFor(() => expect(media.currentTime).toBeGreaterThan(2));
    expect(media.controls).toBe(true);
    media.pause();
  } finally {
    URL.revokeObjectURL(url);
  }
});
