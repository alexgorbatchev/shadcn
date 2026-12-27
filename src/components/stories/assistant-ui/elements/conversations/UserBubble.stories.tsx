import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { UserBubble } from "../../../../assistant-ui/elements/UserBubble.js";
import { expectInside, expectSameEnd } from "../geometry.js";

const meta: Meta<typeof UserBubble> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/UserBubble",
  component: UserBubble,
  tags: ["autodocs", "test"],
  args: { children: "Inspect the service" },
  decorators: [
    (Story) => (
      <div className="flex w-full max-w-sm flex-col" data-testid="Column">
        <Story />
      </div>
    ),
  ],
};
export default meta;
type Story = StoryObj<typeof UserBubble>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectSameEnd(canvas.getByTestId("UserBubble"), canvas.getByTestId("Column"));
  },
};
export const LongMessage: Story = {
  args: {
    children:
      "Compare the last three deployments, list what changed between them, and check /srv/releases/2026-10-12/configuration/production.toml for differences.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bubble = canvas.getByTestId("UserBubble");
    await expectInside(canvas.getByText(/^Compare/), bubble);
    await expect(bubble.getBoundingClientRect().width).toBeLessThan(
      canvas.getByTestId("Column").getBoundingClientRect().width,
    );
  },
};
