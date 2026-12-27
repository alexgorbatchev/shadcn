import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import { VoiceStatusDot } from "../../../../assistant-ui/native/VoiceStatusDot.js";
import { NativeVoiceFixture } from "../fixtures/nz/NativeVoiceFixture.js";
import { VoiceStateLabel } from "../fixtures/nz/VoiceStateLabel.js";

const meta: Meta<typeof VoiceStatusDot> = {
  component: VoiceStatusDot,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceStatusDot",
  tags: ["autodocs", "test"],
  render: () => (
    <NativeVoiceFixture>
      <div className="flex items-center gap-2 text-base">
        <VoiceStatusDot />
        <VoiceStateLabel />
      </div>
    </NativeVoiceFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof VoiceStatusDot>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status", { name: "Voice idle" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Start voice session" }));
    await expect(canvas.getByRole("status", { name: "Voice connecting" })).toBeVisible();
    await expect(canvas.getByText("Connecting", { exact: true })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Provider connected" }));
    await expect(canvas.getByRole("status", { name: "Voice listening" })).toBeVisible();
    await expect(canvas.getByText("Listening", { exact: true })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Provider speaking" }));
    await expect(canvas.getByRole("status", { name: "Voice speaking" })).toBeVisible();
    await expect(canvas.getByText("Speaking", { exact: true })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Provider ended" }));
    await expect(canvas.getByRole("status", { name: "Voice idle" })).toBeVisible();
    await expect(canvas.getByText("Idle", { exact: true })).toBeVisible();
  },
};
export const CompactDark: Story = { ...Default, globals: { theme: "dark", density: "compact" }, play: Default.play };
export const ComfortableLight: Story = {
  ...Default,
  globals: { theme: "light", density: "comfortable" },
  play: Default.play,
};

export const ReducedMotion: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Start voice session" }));
    const status = canvas.getByRole("status", { name: "Voice connecting" });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      await waitFor(() => expect(status.getAnimations()).toHaveLength(0));
    }
  },
};
