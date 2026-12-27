import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { Frac } from "../../../../assistant-ui/elements/Frac.js";
const meta: Meta<typeof Frac> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/text-formatting/Frac",
  component: Frac,
  tags: ["autodocs", "test"],
  args: { over: "numerator", under: "denominator" },
};
export default meta;
type Story = StoryObj<typeof Frac>;
const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const numerator = canvas.getByText("numerator");
    const denominator = canvas.getByText("denominator");
    await expect(canvas.getByRole("math").getBoundingClientRect().width).toBeGreaterThan(0);
    await expect(numerator.getBoundingClientRect().bottom).toBeLessThan(denominator.getBoundingClientRect().top);
    await expect(Number.parseFloat(getComputedStyle(numerator).fontSize)).toBeCloseTo(
      Number.parseFloat(getComputedStyle(canvas.getByRole("math")).fontSize),
    );
  },
};
export { Default as Frac };
