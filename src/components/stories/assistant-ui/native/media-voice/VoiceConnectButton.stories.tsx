import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { AuiIf } from "@assistant-ui/react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { VoiceConnectButton } from "../../../../assistant-ui/native/VoiceConnectButton.js";
import { NativeVoiceFixture } from "../fixtures/nz/NativeVoiceFixture.js";
import { VoiceStatusDot } from "../../../../assistant-ui/native/VoiceStatusDot.js";
import { VoiceStateLabel } from "../fixtures/nz/VoiceStateLabel.js";
const meta: Meta<typeof VoiceConnectButton> = {
  component: VoiceConnectButton,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceConnectButton",
  tags: ["autodocs", "test"],
  render: () => (
    <NativeVoiceFixture>
      <div className="flex min-h-control flex-wrap items-center gap-4 text-base">
        <AuiIf condition={(state) => state.thread.voice === undefined || state.thread.voice.status.type === "ended"}>
          <VoiceConnectButton />
        </AuiIf>
        <div className="flex items-center gap-2">
          <VoiceStatusDot />
          <VoiceStateLabel />
        </div>
      </div>
    </NativeVoiceFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof VoiceConnectButton>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Connect" }));
    await waitFor(() => expect(canvas.getByRole("status", { name: "Voice connecting" })).toBeVisible());
    await expect(canvas.getByText("Connecting", { exact: true })).toBeVisible();
    await expect(canvas.queryByRole("button", { name: "Connect" })).not.toBeInTheDocument();
  },
};
export const CompactDark: Story = { ...Default, globals: { theme: "dark", density: "compact" }, play: Default.play };
export const ComfortableLight: Story = {
  ...Default,
  globals: { theme: "light", density: "comfortable" },
  play: Default.play,
};
export const PendingToolAction: Story = {
  render: () => (
    <NativeVoiceFixture
      initialMessages={[
        {
          role: "assistant",
          content: [{ type: "text", text: "Waiting for approval" }],
          status: { type: "requires-action", reason: "tool-calls" },
        },
      ]}
    >
      <VoiceConnectButton />
    </NativeVoiceFixture>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: "Connect" })).toBeDisabled();
  },
};
