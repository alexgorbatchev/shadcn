import { within } from "storybook/test";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, fn } from "storybook/test";
import { StoppedRun } from "../../../../assistant-ui/elements/StoppedRun.js";
const meta: Meta<typeof StoppedRun> = {
  component: StoppedRun,
  render: (args) => <StoppedRun {...args} />,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/StoppedRun",
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof StoppedRun>;
export const Default: Story = {
  args: { words: ["Inspecting", "the", "workspace"], reason: "Stopped by user", onContinue: fn(), onDiscard: fn() },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Stopped by user")).toBeVisible());
  },
};
export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };
/** When the reason and the actions need two lines, the actions stay together on the second. */
export const NarrowActions: Story = {
  ...Default,
  render: (args) => (
    <div className="w-72">
      <StoppedRun {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const top = (name: string): number => canvas.getByRole("button", { name }).getBoundingClientRect().top;
    await expect(top("Continue")).toBeGreaterThan(
      canvas.getByText("Stopped by user").getBoundingClientRect().bottom - 1,
    );
    await expect(top("Discard")).toBe(top("Continue"));
  },
};
