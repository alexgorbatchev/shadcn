import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, within } from "storybook/test";
import { HarnessIcon } from "../../HarnessIcon";
import { Stack } from "../../Stack";

const meta: Meta<typeof HarnessIcon> = {
  title: "@alexgorbatchev/shadcn/components/data-display/HarnessIcon",
  component: HarnessIcon,
  tags: ["autodocs", "test"],
  args: { kind: "codex" },
};

export default meta;
type Story = StoryObj<typeof HarnessIcon>;

export const AllHarnesses: Story = {
  render: () => (
    <Stack direction="horizontal" gap="control">
      <HarnessIcon kind="codex" />
      <HarnessIcon kind="claude" />
      <HarnessIcon kind="antigravity" />
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByTestId("OpenAILogo")).toBeVisible();
    await expect(canvas.getByTestId("ClaudeLogo")).toBeVisible();
    const logo = canvasElement.querySelector("img");
    await waitFor(async () => expect(logo?.naturalWidth).toBeGreaterThan(0));
    await expect(canvas.queryByRole("img")).toBeNull();
  },
};
