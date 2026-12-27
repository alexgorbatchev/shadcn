import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, spyOn, waitFor, within } from "storybook/test";

import audio from "../assistant-ui/elements/fixtures/sample.wav?url";
import { AudioPlayer } from "../../AudioPlayer";
import { AudioSourceFixture } from "../assistant-ui/elements/helpers.js";
const meta: Meta<typeof AudioPlayer> = {
  title: "@alexgorbatchev/shadcn/components/media/AudioPlayer",
  component: AudioPlayer,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "AudioPlayer plays an audio file with a seek bar and its position. Import it from the package root; `@alexgorbatchev/shadcn/assistant-ui/audio-player` exports the same component. Starting one pauses any other AudioPlayer or AudioClipButton on the page. A file that fails to load and playback the browser blocked each say so, and pressing play tries again. Pass `captions`, a WebVTT URL, when there is a transcript. For a short clip in a row or a list, use AudioClipButton.",
      },
    },
  },
  args: { src: audio, title: "Narration" },
};
export default meta;
type Story = StoryObj<typeof AudioPlayer>;
export const Playback: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const media = canvasElement.querySelector("audio");
    if (!media) throw new Error("Audio element missing");
    await waitFor(() => expect(media.readyState).toBeGreaterThanOrEqual(1));
    await expect(canvas.getByRole("button", { name: "Play Narration" })).toBeEnabled();
    await expect(canvas.getByRole("slider", { name: "Seek" })).toHaveValue("0");
  },
};
export const LoadFailure: Story = {
  args: { src: "data:audio/mpeg;base64,broken" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "Couldn't load the audio. Press play to try again.",
    );
    await expect(canvas.getByRole("slider")).toBeDisabled();
    // Pressing play loads the file again, and says so again when it still fails.
    const load = spyOn(HTMLMediaElement.prototype, "load");
    const message = canvas.getByRole("alert");
    await userEvent.click(canvas.getByRole("button", { name: "Play Narration" }));
    await expect(load).toHaveBeenCalledOnce();
    load.mockRestore();
    await waitFor(() => expect(canvas.getByRole("alert")).not.toBe(message));
  },
};
export const PlaybackBlocked: Story = {
  beforeEach: () => {
    const play = spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(
      new DOMException("play() is not allowed", "NotAllowedError"),
    );
    return () => play.mockRestore();
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Play Narration" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("The browser blocked playback. Press play again.");
    await expect(canvas.getByRole("button", { name: "Play Narration" })).toBeEnabled();
  },
};
export const SourceRecovery: Story = {
  render: () => <AudioSourceFixture />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Couldn't load the audio.");
    const load = canvas.getByRole("button", { name: "Load valid audio" });
    const change = canvas.getByRole("button", { name: "Change audio source" });
    const player = canvas.getByRole("slider", { name: "Seek" }).closest('[data-slot="audio-player"]');
    if (!player) throw new Error("Audio player missing");
    await expect(load.getBoundingClientRect().top).toBeGreaterThan(player.getBoundingClientRect().bottom + 2);
    await userEvent.click(load);
    await waitFor(() => expect(canvas.queryByRole("alert")).not.toBeInTheDocument());
    await expect(canvas.getByText("Audio")).toBeVisible();
    const artwork = player.querySelector("img");
    const track = player.querySelector('[data-slot="slider-track"]');
    if (!artwork || !track) throw new Error("Artwork or seek track missing");
    await expect(artwork).toHaveAttribute("alt", "");
    await expect(track.getBoundingClientRect().left).toBeCloseTo(artwork.getBoundingClientRect().left, 0);
    await expect(canvas.getByRole("button", { name: "Play audio" })).toBeEnabled();
    await userEvent.click(change);
    await expect(await canvas.findByRole("button", { name: "Play audio" })).toBeVisible();
    await expect(canvas.getByRole("slider", { name: "Seek" })).toHaveValue("0");
  },
};
