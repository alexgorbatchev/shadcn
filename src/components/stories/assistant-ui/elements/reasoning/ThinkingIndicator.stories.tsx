import { within } from "storybook/test";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor } from "storybook/test";
import { ThinkingIndicator } from "../../../../assistant-ui/elements/ThinkingIndicator.js";
const meta: Meta<typeof ThinkingIndicator> = {
  component: ThinkingIndicator,
  render: (args) => <ThinkingIndicator {...args} />,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ThinkingIndicator",
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof ThinkingIndicator>;
export const Default: Story = {
  args: { label: "Reviewing source", elapsed: "2 seconds" },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Reviewing source")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("2 seconds")).toBeVisible());
  },
};
/** A label that wraps keeps the dot beside its first line. */
export const WrappingLabel: Story = {
  args: { label: "Searching places for a kitchen that still serves dinner after eleven at night" },
  render: (args) => (
    <div className="w-60">
      <ThinkingIndicator {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const label = await within(canvasElement).findByText(args.label);
    const row = label.parentElement!;
    const dot = row.querySelector(".rounded-full")!.getBoundingClientRect();
    const { top, height } = label.getBoundingClientRect();
    const line = Number.parseFloat(getComputedStyle(label).lineHeight);
    await expect(height).toBeGreaterThan(line * 1.5);
    await expect(dot.top + dot.height / 2).toBeCloseTo(top + line / 2, 0);
  },
};
export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };
