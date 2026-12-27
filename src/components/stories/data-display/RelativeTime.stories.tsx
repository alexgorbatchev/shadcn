import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { RelativeTime } from "../../RelativeTime";

const now = "2026-03-04T12:00:00Z";

const meta: Meta<typeof RelativeTime> = {
  title: "@alexgorbatchev/shadcn/components/data-display/RelativeTime",
  component: RelativeTime,
  tags: ["autodocs", "test"],
  args: { value: "2026-03-04T11:55:00Z", now },
};
export default meta;
type Story = StoryObj<typeof RelativeTime>;

export const Past: Story = {
  args: { formatTitle: (date) => date.toISOString() },
  play: async ({ canvasElement }) => {
    const time = within(canvasElement).getByText("5m ago");
    await expect(time).toHaveAttribute("datetime", "2026-03-04T11:55:00.000Z");
    await expect(time).toHaveAttribute("title", "2026-03-04T11:55:00.000Z");
  },
};

export const Future: Story = {
  args: { value: "2026-03-06T13:00:00Z" },
  play: async ({ canvasElement }) => {
    const time = within(canvasElement).getByText("in 2d");
    // The reader's own locale and time zone decide the wording of the tooltip.
    await expect(time.title).toContain("2026");
  },
};

export const Seconds: Story = {
  args: { value: "2026-03-04T11:59:48Z", smallestUnit: "second" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("12s ago")).toBeVisible();
  },
};

export const NoTime: Story = {
  args: { value: null, fallback: "never" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("never")).toBeVisible();
    await expect(canvasElement.querySelector("time")).toBeNull();
  },
};
