import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import { VoiceOrb } from "../../../../assistant-ui/native/VoiceOrb.js";
import { NativeVoiceFixture } from "../fixtures/nz/NativeVoiceFixture.js";
import { VoiceStateLabel } from "../fixtures/nz/VoiceStateLabel.js";

const meta: Meta<typeof VoiceOrb> = {
  component: VoiceOrb,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceOrb",
  tags: ["autodocs", "test"],
  render: (args) => (
    <NativeVoiceFixture>
      <div className="flex items-center gap-2 text-base">
        <VoiceOrb {...args} />
        <VoiceStateLabel state={args.state} />
      </div>
    </NativeVoiceFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof VoiceOrb>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("img", { name: "Voice activity: idle" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Start voice session" }));
    await expect(canvas.getByRole("img", { name: "Voice activity: connecting" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Provider connected" }));
    await expect(canvas.getByRole("img", { name: "Voice activity: listening" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Provider speaking" }));
    const orb = canvas.getByRole("img", { name: "Voice activity: speaking" });
    const simulation = canvas.getByRole("group", { name: "Simulate voice events" });
    await expect(orb).toBeVisible();
    await expect(canvas.getByText("Speaking", { exact: true })).toBeVisible();
    await expect(simulation.getBoundingClientRect().top - orb.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(8);
  },
};
export const NativeVolume: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Start voice session" }));
    await userEvent.click(canvas.getByRole("button", { name: "Provider connected" }));
    const element = canvas.getByRole("img", { name: "Voice activity: listening" });
    if (!(element instanceof HTMLCanvasElement)) throw new Error("Expected the native canvas");
    const gl = element.getContext("webgl2");
    if (!gl) throw new Error("Expected native WebGL2");
    await waitFor(() => expect(gl.getParameter(gl.CURRENT_PROGRAM)).toBeInstanceOf(WebGLProgram));
    const program = gl.getParameter(gl.CURRENT_PROGRAM);
    if (!(program instanceof WebGLProgram)) throw new Error("Expected the actual linked program");
    const amplitude = gl.getUniformLocation(program, "u_amplitude");
    if (!amplitude) throw new Error("Expected the actual amplitude uniform");
    const previous = gl.getUniform(program, amplitude);
    if (typeof previous !== "number") throw new Error("Expected a scalar amplitude");
    await userEvent.click(canvas.getByRole("button", { name: "Provider volume" }));
    await waitFor(() => expect(gl.getUniform(program, amplitude)).toBeGreaterThan(previous));
  },
};
export const Override: Story = {
  args: { state: "muted", variant: "warning" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("img", { name: "Voice activity: muted" })).toBeVisible();
    await expect(canvas.getByText("Muted", { exact: true })).toBeVisible();
  },
};
export const CompactDark: Story = { ...Default, globals: { theme: "dark", density: "compact" }, play: Default.play };
export const ComfortableLight: Story = {
  ...Default,
  globals: { theme: "light", density: "comfortable" },
  play: Default.play,
};
