import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Chart } from "../../../../assistant-ui/elements/Chart.js";
const meta: Meta<typeof Chart> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/Chart",
  component: Chart,
  tags: ["autodocs", "test"],
  args: { label: "Requests", value: "132", delta: "+12%", points: [12, 18, 9, 32, 25, 40], visibleCount: 6 },
};
export default meta;
type Story = StoryObj<typeof Chart>;
export const Area: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const application = canvas.getByRole("application", { name: "Requests: 132" });
    await expect(application).toBeVisible();
    await expect(canvas.getByText("+12%")).toBeVisible();
    application.focus();
    await userEvent.keyboard("{ArrowLeft}");
    const tooltip = await canvas.findByRole("status");
    await waitFor(() => expect(within(tooltip).getByText("12")).toBeVisible());
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(within(tooltip).getByText("18")).toBeVisible());
  },
};
export const Line: Story = {
  args: { variant: "line", delta: "−4%", upIsGood: false },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("application", { name: "Requests: 132" })).toBeVisible();
    await expect(within(canvasElement).getByText("−4%")).toBeVisible();
  },
};
async function expectWholeBars(canvasElement: HTMLElement, count: number): Promise<void> {
  const application = within(canvasElement).getByRole("application", { name: "Requests: 132" });
  await expect(application).toBeVisible();
  const bars = (): DOMRect[] =>
    [...canvasElement.querySelectorAll(".recharts-bar-rectangle path")].map((bar) => bar.getBoundingClientRect());
  await waitFor(() => expect(bars()).toHaveLength(count));
  const plot = application.getBoundingClientRect();
  for (const bar of bars()) {
    // A share of the plot for each of the six points, however many are shown yet.
    await expect(bar.width).toBeCloseTo(bars()[0].width, 0);
    await expect(bar.width).toBeLessThan(plot.width / 6);
    await expect(bar.width).toBeGreaterThan(plot.width / 12);
    await expect(bar.left).toBeGreaterThan(plot.left);
    await expect(bar.right).toBeLessThan(plot.right);
  }
}
export const Bars: Story = {
  args: { variant: "bars", trend: "flat", visibleCount: 3 },
  play: async ({ canvasElement }) => {
    await expectWholeBars(canvasElement, 3);
    const canvas = within(canvasElement);
    const chart = canvas.getByRole("application", { name: "Requests: 132" });
    chart.focus();
    await userEvent.keyboard("{ArrowRight}");
    const tooltip = await canvas.findByRole("status");
    await expect(within(tooltip).getByText("18")).toBeVisible();
    const bars = [...chart.querySelectorAll(".recharts-bar-rectangle path")];
    for (const bar of bars) {
      await expect(tooltip.getBoundingClientRect().bottom).toBeLessThanOrEqual(bar.getBoundingClientRect().top);
    }
  },
};
export const AllBars: Story = {
  args: { variant: "bars" },
  play: async ({ canvasElement }) => expectWholeBars(canvasElement, 6),
};
export const FirstBar: Story = {
  args: { variant: "bars", visibleCount: 1 },
  play: async ({ canvasElement }) => expectWholeBars(canvasElement, 1),
};
export const Empty: Story = {
  args: { points: [], visibleCount: 0, value: "0", delta: undefined },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("0")).toBeVisible();
    await expect(within(canvasElement).queryByText("+12%")).not.toBeInTheDocument();
  },
};
