import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { Sup } from "../../../../assistant-ui/elements/Sup.js";
const meta: Meta<typeof Sup> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/Sup",
  component: Sup,
  tags: ["autodocs", "test"],
  args: { children: "2" },
};
export default meta;
type Story = StoryObj<typeof Sup>;
const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("superscript")).toHaveTextContent("2");
  },
};
export { Default as Sup };
