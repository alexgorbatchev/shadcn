import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { ClaudeLogo } from "../../../../assistant-ui/elements/ClaudeLogo.js";
const meta: Meta<typeof ClaudeLogo> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/branding/ClaudeLogo",
  component: ClaudeLogo,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof ClaudeLogo>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId("ClaudeLogo")).toBeVisible();
  },
};
export const Small: Story = {
  args: { size: "sm" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByTestId("ClaudeLogo")).toBeVisible();
  },
};
