import type { Meta, StoryObj } from "storybook-react-rsbuild";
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
    await expect(within(tooltip).getByText("Point 1")).toBeVisible();
    await expect(within(tooltip).getByText("Requests")).toBeVisible();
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
async function expectWholeBars(canvasElement: HTMLElement, count: number, total: number): Promise<void> {
  const application = within(canvasElement).getByRole("application", { name: "Requests: 132" });
  await expect(application).toBeVisible();
  const bars = (): DOMRect[] =>
    [...canvasElement.querySelectorAll(".recharts-bar-rectangle path")].map((bar) => bar.getBoundingClientRect());
  await waitFor(() => expect(bars()).toHaveLength(count));
  const plot = application.getBoundingClientRect();
  for (const bar of bars()) {
    // Each point gets a share of the plot, including those still waiting to be shown.
    await expect(bar.width).toBeCloseTo(bars()[0].width, 0);
    await expect(bar.width).toBeLessThan(plot.width / total);
    await expect(bar.width).toBeGreaterThan(plot.width / (2 * total));
    await expect(bar.left).toBeGreaterThan(plot.left);
    await expect(bar.right).toBeLessThan(plot.right);
  }
}
export const Bars: Story = {
  args: { variant: "bars", trend: "flat", points: [12, 18, 9], visibleCount: 3 },
  play: async ({ args, canvasElement }) => {
    await expectWholeBars(canvasElement, 3, args.points.length);
    const canvas = within(canvasElement);
    const chart = canvas.getByRole("application", { name: "Requests: 132" });
    const plotTop = chart.getBoundingClientRect().top;
    chart.focus();
    await userEvent.keyboard("{ArrowRight}");
    const tooltip = await canvas.findByRole("status");
    await expect(within(tooltip).getByText("18")).toBeVisible();
    await expect(within(tooltip).getByText("Point 2")).toBeVisible();
    await expect(within(tooltip).getByText("Requests")).toBeVisible();
    await expect(chart.getBoundingClientRect().top - tooltip.getBoundingClientRect().bottom).toBeGreaterThanOrEqual(4);
    await expect(chart.getBoundingClientRect().top).toBeCloseTo(plotTop);
    await expect(chart).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip).not.toBeVisible());
    await expect(chart).toHaveFocus();
  },
};
export const AllBars: Story = {
  args: { variant: "bars" },
  play: async ({ args, canvasElement }) => expectWholeBars(canvasElement, 6, args.points.length),
};
export const FirstBar: Story = {
  args: { variant: "bars", visibleCount: 1 },
  play: async ({ args, canvasElement }) => expectWholeBars(canvasElement, 1, args.points.length),
};
export const Empty: Story = {
  args: { points: [], visibleCount: 0, value: "0", delta: undefined },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("0")).toBeVisible();
    await expect(within(canvasElement).queryByText("+12%")).not.toBeInTheDocument();
  },
};
