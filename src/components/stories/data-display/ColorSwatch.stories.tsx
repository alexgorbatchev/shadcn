import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { ColorSwatch } from "../../ColorSwatch";
import { Text } from "../../Text";

const meta: Meta<typeof ColorSwatch> = {
  title: "@alexgorbatchev/shadcn/components/data-display/ColorSwatch",
  component: ColorSwatch,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "ColorSwatch shows a color that comes from data, such as one a person chose. `square` reads as a sample of a color and `circle` marks the person or thing that owns it. Its edge keeps a color close to the page visible. It is hidden from assistive technology, so name what it stands for beside it; `Text` and `IconText` take it as their `startEnhancer`.",
      },
    },
  },
  args: { color: "#7c3aed" },
  argTypes: { shape: { control: "select", options: ["square", "circle"] } },
};
export default meta;
type Story = StoryObj<typeof ColorSwatch>;

export const Square: Story = {
  play: async ({ canvasElement }) => {
    const swatch = canvasElement.querySelector("[data-slot='color-swatch']")!;
    await expect(swatch).toHaveAttribute("aria-hidden", "true");
    await expect(getComputedStyle(swatch).backgroundColor).toBe("rgb(124, 58, 237)");
  },
};

export const BesideAName: Story = {
  render: () => (
    <Text startEnhancer={<ColorSwatch shape="circle" color="rgb(13 148 136)" data-testid="swatch" />}>Robin</Text>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const swatch = canvas.getByTestId("swatch").getBoundingClientRect();
    const name = canvas.getByText("Robin").getBoundingClientRect();
    await expect(swatch.width).toBe(swatch.height);
    await expect(Math.abs(swatch.top + swatch.height / 2 - (name.top + name.height / 2))).toBeLessThanOrEqual(1);
  },
};

export const CloseToThePage: Story = {
  render: () => (
    <div className="flex gap-2">
      <ColorSwatch color="var(--background)" />
      <ColorSwatch color="white" />
      <ColorSwatch color="black" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    for (const swatch of canvasElement.querySelectorAll("[data-slot='color-swatch']")) {
      const style = getComputedStyle(swatch);
      await expect(style.borderTopWidth).toBe("1px");
      await expect(style.borderTopColor).not.toBe(style.backgroundColor);
    }
  },
};
