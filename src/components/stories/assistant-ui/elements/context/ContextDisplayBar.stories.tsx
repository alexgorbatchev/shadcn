import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, within } from "storybook/test";
import { ContextDisplayBar } from "../../../../assistant-ui/elements/ContextDisplayBar.js";
const meta: Meta<typeof ContextDisplayBar> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayBar",
  component: ContextDisplayBar,
  tags: ["autodocs", "test"],
  args: { modelContextWindow: 10000, usage: { totalTokens: 7500 } },
};
export default meta;
type Story = StoryObj<typeof ContextDisplayBar>;
const Default: Story = {
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "Context usage" });
    await expect(trigger).toHaveTextContent("7.5k (75%)");
    await userEvent.hover(trigger);
    const tooltip = await within(document.body).findByRole("dialog", { name: "Context usage" });
    await expect(within(tooltip).getByRole("meter", { name: "Context window used" })).toHaveAttribute(
      "aria-valuenow",
      "75",
    );
  },
};

export { Default as ContextDisplayBar };
