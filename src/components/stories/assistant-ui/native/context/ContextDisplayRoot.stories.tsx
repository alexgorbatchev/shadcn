import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ChartPieIcon } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { ContextDisplayRoot } from "../../../../assistant-ui/native/ContextDisplayRoot.js";
import { ContextDisplayTrigger } from "../../../../assistant-ui/elements/ContextDisplayTrigger.js";
import { ContextDisplayContent } from "../../../../assistant-ui/elements/ContextDisplayContent.js";
import { NativeRuntimeFixture } from "../helpers.js";
const meta: Meta<typeof ContextDisplayRoot> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/context/ContextDisplayRoot",
  component: ContextDisplayRoot,
  tags: ["autodocs", "test"],
  args: { modelContextWindow: 10000 },
  render: (args) => (
    <NativeRuntimeFixture
      fitContent
      initialMessages={[
        { role: "assistant", content: "Complete", metadata: { custom: { usage: { totalTokens: 4500 } } } },
      ]}
    >
      <ContextDisplayRoot {...args}>
        <ContextDisplayTrigger aria-label="Context usage">
          <ChartPieIcon aria-hidden="true" data-icon="inline-start" />
          Usage
        </ContextDisplayTrigger>
        <ContextDisplayContent side="bottom" />
      </ContextDisplayRoot>
    </NativeRuntimeFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof ContextDisplayRoot>;
const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByRole("button", { name: "Context usage" }));
    await expect(await canvas.findByRole("dialog", { name: "Context usage" })).toHaveTextContent("45% full");
  },
};

export { Default as ContextDisplayRoot };
