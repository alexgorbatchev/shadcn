import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { ImageSwipeDivider } from "../../image-viewer";

const meta: Meta<typeof ImageSwipeDivider> = {
  title: "@alexgorbatchev/shadcn/components/data-display/ImageSwipeDivider",
  component: ImageSwipeDivider,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "Import from `@alexgorbatchev/shadcn/image-viewer`. ImageSwipeDivider is the draggable line between two images stacked in one box, for an app that loads and places its images itself and holds the position; `ImageComparison` does all of that. Put it last in a positioned box, and clip the before image to its first `value` percent. The arrow keys move it by 1, and Page Up and Page Down by 10.",
      },
    },
  },
  args: { beforeLabel: "Baseline", afterLabel: "Current" },
  render: function Render(args) {
    const [value, setValue] = useState(30);
    return (
      <div className="relative h-48 w-80">
        <div className="absolute inset-0 bg-chart-1" />
        <div
          data-testid="before"
          className="absolute inset-0 bg-chart-2"
          style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}
        />
        <ImageSwipeDivider {...args} value={value} onValueChange={setValue} />
      </div>
    );
  },
};
export default meta;
type Story = StoryObj<typeof ImageSwipeDivider>;

export const Controlled: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const divider = canvas.getByRole("slider", { name: "Swipe divider" });
    await expect(divider).toHaveAttribute("aria-valuetext", "Baseline 30%, Current 70%");
    divider.focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(divider).toHaveAttribute("aria-valuetext", "Baseline 31%, Current 69%");
    await expect(canvas.getByTestId("before")).toHaveStyle({ clipPath: "inset(0px 69% 0px 0px)" });
  },
};
