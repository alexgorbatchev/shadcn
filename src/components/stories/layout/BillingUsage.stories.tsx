import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, within } from "storybook/test";
import { BillingUsage } from "../../BillingUsage";
const meta: Meta<typeof BillingUsage> = {
  title: "@alexgorbatchev/shadcn/components/layout/BillingUsage",
  component: BillingUsage,
  tags: ["autodocs", "test"],
  args: {
    plan: "Team",
    price: "$49",
    period: "per month",
    metrics: [
      { id: "storage", label: "Storage", used: 42, limit: 100, unit: "GB" },
      { id: "seats", label: "Seats", used: 8, limit: 10 },
    ],
    onManage: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof BillingUsage>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent, args }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("meter", { name: "Storage" })).toHaveAttribute("aria-valuenow", "42");
    await expect(c.getByText("42 / 100 GB")).toBeVisible();
    // Each bar sits closer to its own label than to the next metric, and the value ends at the bar's end.
    const storage = c.getByRole("meter", { name: "Storage" });
    const track = storage.querySelector("[data-slot=meter-track]")!.getBoundingClientRect();
    const value = c.getByText("42 / 100 GB").getBoundingClientRect();
    const seats = c.getByRole("meter", { name: "Seats" }).getBoundingClientRect();
    await expect(value.right).toBeCloseTo(track.right, 0);
    await expect(track.top - value.bottom).toBeLessThan(seats.top - track.bottom);
    await userEvent.click(c.getByRole("button", { name: "Manage billing" }));
    await expect(args.onManage).toHaveBeenCalled();
  },
};
export const Pending: Story = {
  args: { pending: true },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("button", { name: "Manage billing" })).toBeDisabled();
  },
};
