import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, within, waitFor } from "storybook/test";
import { ActivityGraph } from "../../../../assistant-ui/elements/ActivityGraph.js";
import { expectCentredOn } from "../geometry.js";
const meta: Meta<typeof ActivityGraph> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ActivityGraph",
  component: ActivityGraph,
  tags: ["autodocs", "test"],
  args: {
    title: "Agent activity",
    total: "6 tasks",
    start: "2026-10-01",
    end: "2026-10-20",
    data: [
      { date: "2026-10-12", count: 4 },
      { date: "2026-10-13", count: 2 },
    ],
  },
};
export default meta;
type Story = StoryObj<typeof ActivityGraph>;
export const Active: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Agent activity")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("6 tasks")).toBeVisible());
    await expectCentredOn(canvas.getByText("Mon"), canvas.getByLabelText("4 contributions on Oct 12, 2026"));
    await expectCentredOn(canvas.getByText("Sun"), canvas.getByLabelText("0 contributions on Oct 11, 2026"));
    await userEvent.hover(canvas.getByLabelText("4 contributions on Oct 12, 2026"));
    const tooltip = await canvas.findByRole("tooltip");
    await expect(tooltip).toHaveTextContent("4 contributions on Oct 12, 2026");
    await expect(tooltip.getBoundingClientRect().top).toBeGreaterThan(
      canvas.getByText("Agent activity").getBoundingClientRect().bottom,
    );
  },
};
export const Empty: Story = {
  args: { data: [], total: "0 tasks" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("0 tasks")).toBeVisible());
    await waitFor(() => expect(canvas.getByLabelText("0 contributions on Oct 12, 2026")).toBeVisible());
  },
};
