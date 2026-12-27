import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { PaceMeter } from "../../PaceMeter";

const meta: Meta<typeof PaceMeter> = {
  title: "@alexgorbatchev/shadcn/components/data-display/PaceMeter",
  component: PaceMeter,
  tags: ["autodocs", "test"],
  args: { label: "Used", value: 78, target: 67, valueLabel: "78%", paceLabel: "11% ahead of pace" },
};

export default meta;
type Story = StoryObj<typeof PaceMeter>;

export const WithRefill: Story = {
  args: { refill: { label: "At reset", value: "+78% in 2d 7h" } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const meter = canvas.getByRole("meter", { name: "Used" });
    await expect(meter).toHaveAttribute("aria-valuetext", "78%, 11% ahead of pace");
    await expect(canvas.getByText("11% ahead of pace")).toBeVisible();
    await expect(canvas.getByRole("img", { name: "At reset" })).toBeVisible();
    await expect(canvas.getByText("+78% in 2d 7h")).toBeVisible();
    const track = meter.querySelector("[data-slot=meter-track]");
    const marker = meter.querySelector("[data-slot=pace-marker]");
    if (!track || !marker) throw new Error("Expected a track and pace marker");
    const bar = track.getBoundingClientRect();
    const mark = marker.getBoundingClientRect();
    await expect((mark.x + mark.width / 2 - bar.x) / bar.width).toBeCloseTo(0.67, 2);
  },
};

export const WithoutRefill: Story = {
  args: { value: 30, target: 98, valueLabel: "30%", paceLabel: "68% under pace" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("meter", { name: "Used" })).toHaveAttribute("aria-valuenow", "30");
    await expect(canvas.getByText("68% under pace")).toBeVisible();
    await expect(canvas.queryByRole("img", { name: "At reset" })).toBeNull();
  },
};
