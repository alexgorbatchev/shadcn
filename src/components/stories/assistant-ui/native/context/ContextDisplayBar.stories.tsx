import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, within } from "storybook/test";
import { ContextDisplayBar } from "../../../../assistant-ui/native/ContextDisplayBar.js";
import { expectInOrder } from "../../elements/geometry.js";
import { NativeRuntimeFixture } from "../helpers.js";
const meta: Meta<typeof ContextDisplayBar> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/context/ContextDisplayBar",
  component: ContextDisplayBar,
  tags: ["autodocs", "test"],
  args: { modelContextWindow: 10000 },
  render: (args) => (
    <NativeRuntimeFixture
      initialMessages={[
        { role: "assistant", content: "Complete", metadata: { custom: { usage: { totalTokens: 7500 } } } },
      ]}
    >
      <ContextDisplayBar {...args} />
    </NativeRuntimeFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof ContextDisplayBar>;
export const RuntimeUsage: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Context usage" });
    await expect(trigger).toHaveTextContent("7.5k (75%)");
    await expect(within(trigger).getByTestId("ShareMeter").getBoundingClientRect().width).toBeGreaterThanOrEqual(48);
    await expectInOrder(within(trigger).getByTestId("ShareMeter"), within(trigger).getByText("7.5k (75%)"));
    await userEvent.hover(trigger);
    await expect(await canvas.findByRole("dialog", { name: "Context usage" })).toHaveTextContent("75% full");
  },
};
export const ExplicitUsage: Story = {
  args: { usage: { totalTokens: 2000 } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByRole("button", { name: "Context usage" }));
    await expect(await canvas.findByRole("dialog", { name: "Context usage" })).toHaveTextContent("20% full");
  },
};
