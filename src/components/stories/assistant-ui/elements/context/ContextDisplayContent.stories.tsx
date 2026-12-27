import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ChartPieIcon } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { ContextDisplayContent } from "../../../../assistant-ui/elements/ContextDisplayContent.js";
import { ContextDisplayRoot } from "../../../../assistant-ui/elements/ContextDisplayRoot.js";
import { ContextDisplayTrigger } from "../../../../assistant-ui/elements/ContextDisplayTrigger.js";
const meta: Meta<typeof ContextDisplayContent> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayContent",
  component: ContextDisplayContent,
  tags: ["autodocs", "test"],
  args: { side: "bottom" },
  render: (args) => (
    <ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 0 }}>
      <ContextDisplayTrigger aria-label="Context usage">
        <ChartPieIcon aria-hidden="true" data-icon="inline-start" />
        Usage
      </ContextDisplayTrigger>
      <ContextDisplayContent {...args} />
    </ContextDisplayRoot>
  ),
};
export default meta;
type Story = StoryObj<typeof ContextDisplayContent>;
const Default: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.hover(within(canvasElement).getByRole("button", { name: "Context usage" }));
    const tooltip = await within(document.body).findByRole("dialog", { name: "Context usage" });
    await expect(tooltip).toHaveTextContent("0% full");
    await expect(within(tooltip).getByRole("meter", { name: "Context window used" })).toHaveAttribute(
      "aria-valuenow",
      "0",
    );
    await expect(within(tooltip).queryByText("Input")).not.toBeInTheDocument();
  },
};

export { Default as ContextDisplayContent };
