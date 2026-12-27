import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ChartPieIcon } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { ContextDisplay } from "../../../../assistant-ui/elements/ContextDisplay.js";
const meta: Meta<typeof ContextDisplay> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplay",
  component: ContextDisplay,
  tags: ["autodocs", "test"],
  args: { modelContextWindow: 10000, usage: { totalTokens: 9000 } },
  render: (args) => (
    <ContextDisplay {...args}>
      <ContextDisplay.Trigger aria-label="Context usage">
        <ChartPieIcon aria-hidden="true" data-icon="inline-start" />
        Usage
      </ContextDisplay.Trigger>
      <ContextDisplay.Content side="bottom" />
    </ContextDisplay>
  ),
};
export default meta;
type Story = StoryObj<typeof ContextDisplay>;
const Default: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole("button", { name: "Context usage" }));
    await expect(await within(document.body).findByRole("dialog", { name: "Context usage" })).toHaveTextContent(
      "90% full",
    );
  },
};

export { Default as ContextDisplay };
