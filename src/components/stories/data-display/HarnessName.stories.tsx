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
    const antigravity = canvas.getByText("Antigravity workspace");
    await expect(antigravity).toBeVisible();
    const image = antigravity.parentElement?.querySelector("img");
    if (!image) throw new Error("Missing Antigravity image");
    const textSize = Number.parseFloat(getComputedStyle(antigravity).fontSize);
    await expect(image.getBoundingClientRect().width).toBeCloseTo(textSize, 1);
    await expect(image.getBoundingClientRect().height).toBeCloseTo(textSize, 1);
  },
};

const ALIGNMENT_EXAMPLES = [
  { label: "Codex", unit: "cap" },
  { label: "codex", unit: "cap" },
  { label: "mini", unit: "cap" },
  { label: "run 2", unit: "cap" },
  { label: "run", unit: "ex" },
  { label: "gym", unit: "ex" },
] as const;

export const AutomaticAlignment: Story = {
  render: () => (
    <Stack gap="control">
      {ALIGNMENT_EXAMPLES.map(({ label }) => (
        <HarnessName key={label} kind="codex">
          {label}
        </HarnessName>
      ))}
    </Stack>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await canvasElement.ownerDocument.fonts.ready;

    for (const { label, unit } of ALIGNMENT_EXAMPLES) {
      const content = canvas.getByText(label);
      const row = content.parentElement;
      if (!row) throw new Error(`Missing harness name row for ${label}`);
      const icon = within(row).getByTestId("OpenAILogo").getBoundingClientRect();

      // An inline block with no content has its baseline at its bottom edge.
      const reference = content.ownerDocument.createElement("span");
      reference.style.cssText = `display:inline-block;width:0;height:1${unit};vertical-align:baseline`;
      content.append(reference);
      const ink = reference.getBoundingClientRect();
      reference.remove();

      await expect(Math.abs(icon.top + icon.height / 2 - (ink.top + ink.height / 2))).toBeLessThan(0.5);
      await expect(row.getBoundingClientRect().height).toBeCloseTo(
        Number.parseFloat(getComputedStyle(row).lineHeight),
        1,
      );
    }
  },
};
