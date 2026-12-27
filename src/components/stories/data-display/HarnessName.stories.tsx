import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { HarnessName } from "../../HarnessName";
import { Stack } from "../../Stack";

const meta: Meta<typeof HarnessName> = {
  title: "@alexgorbatchev/shadcn/components/data-display/HarnessName",
  component: HarnessName,
  tags: ["autodocs", "test"],
  args: { kind: "codex" },
};

export default meta;
type Story = StoryObj<typeof HarnessName>;

export const TypeScale: Story = {
  render: () => (
    <Stack gap="control">
      <HarnessName kind="codex" size="sm" />
      <HarnessName kind="claude" size="lg" weight="semibold" />
      <HarnessName kind="antigravity" size="2xl">
        Antigravity workspace
      </HarnessName>
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const small = canvas.getByTestId("OpenAILogo").getBoundingClientRect();
    const large = canvas.getByTestId("ClaudeLogo").getBoundingClientRect();
    await expect(large.width).toBeGreaterThan(small.width);
    await expect(canvas.getByText("Codex")).toBeVisible();
    await expect(canvas.getByText("Claude")).toBeVisible();
    await expect(canvas.getByText("Antigravity workspace")).toBeVisible();
  },
};
