import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, spyOn, waitFor, within } from "storybook/test";
import audio from "../assistant-ui/elements/fixtures/sample.wav?url";
import { AudioClipButton } from "../../AudioClipButton";

const meta: Meta<typeof AudioClipButton> = {
  title: "@alexgorbatchev/shadcn/components/media/AudioClipButton",
  component: AudioClipButton,
  tags: ["autodocs", "test"],
  args: { src: audio, label: "clip of Voice 2", durationMs: 3000 },
  parameters: {
    docs: {
      description: {
        component:
          'AudioClipButton plays a short clip and stops it again, for rows and lists. Nothing is requested before the first press. `src` is a URL, or a function that returns a URL or a `Blob` for audio behind an authenticated API; what it returns is kept, and a failure is retried by pressing again. Starting a clip stops any other AudioClipButton or AudioPlayer on the page. An audio element of your own joins in by calling `claimAudioPlayback(event.currentTarget)` from its `onPlay`. `label` completes the accessible name ("Play clip of Voice 2"); `text` shows a label beside the icon. `startMs` with `durationMs` plays a stretch of a longer file. When audio can no longer be had at all, render text in place of the button.',
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof AudioClipButton>;

export const IconOnly: Story = {
  args: { showDuration: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Play clip of Voice 2" })).toBeEnabled();
    await expect(canvas.getByText("0:03")).toBeVisible();
    await expect(canvasElement.querySelector("audio")).toBeNull();
  },
};

export const WithText: Story = {
  args: { label: "sample of Blair", text: "sample" },
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole("button", { name: "Play sample of Blair" });
    await expect(button).toHaveTextContent("Play sample");
  },
};

export const Loading: Story = {
  args: { src: () => new Promise<never>(() => {}), text: "sample", label: "sample of Blair" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Play sample of Blair" }));
    await expect(canvas.getByRole("button", { name: "Stop sample of Blair" })).toHaveAttribute("aria-busy", "true");
  },
};

export const LoadFailure: Story = {
  args: { src: fn(() => Promise.reject(new Error("offline"))) },
  play: async ({ args, canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Play clip of Voice 2" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "Couldn't load the audio. Press play to try again.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Play clip of Voice 2" }));
    await waitFor(() => expect(args.src).toHaveBeenCalledTimes(2));
    await expect(await canvas.findByRole("alert")).toBeVisible();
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
    await userEvent.click(canvas.getByRole("button", { name: "Play clip of Voice 2" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("The browser blocked playback. Press play again.");
    await expect(canvas.getByRole("button", { name: "Play clip of Voice 2" })).toBeEnabled();
  },
};
