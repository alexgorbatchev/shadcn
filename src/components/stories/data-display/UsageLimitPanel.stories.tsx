import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { CircleCheckIcon } from "lucide-react";
import { expect, within } from "storybook/test";
import { PaceMeter } from "../../PaceMeter";
import { Text } from "../../Text";
import { UsageLimitPanel } from "../../UsageLimitPanel";

const meta: Meta<typeof UsageLimitPanel> = {
  title: "@alexgorbatchev/shadcn/components/data-display/UsageLimitPanel",
  component: UsageLimitPanel,
  tags: ["autodocs", "test"],
  args: { title: "Weekly limit" },
};

export default meta;
type Story = StoryObj<typeof UsageLimitPanel>;

export const WithReadings: Story = {
  args: {
    status: (
      <Text tone="success" startEnhancer={<CircleCheckIcon aria-hidden="true" />}>
        Lasts until reset
      </Text>
    ),
    meter: (
      <PaceMeter
        label="Used"
        value={3}
        target={10}
        valueLabel="3%"
        paceLabel="7% under pace"
        refill={{ label: "At reset", value: "+3% in 6d 6h" }}
      />
    ),
    facts: [
      { label: "Burn rate", value: "0.2%/h" },
      { label: "Sustainable rate", value: "0.6%/h" },
      { label: "Unused at reset", value: "71%" },
      { label: "Resets", value: "Sat, Jan 2, 02:32 PM" },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 3, name: "Weekly limit" })).toBeVisible();
    await expect(canvas.getByText("Lasts until reset")).toBeVisible();
    await expect(canvas.getByRole("meter", { name: "Used" })).toHaveAttribute("aria-valuetext", "3%, 7% under pace");
    await expect(canvas.getByText("Unused at reset")).toBeVisible();
    await expect(canvas.getByText("71%")).toBeVisible();
  },
};

export const WithoutMeter: Story = {
  args: { level: 2, facts: [{ label: "Used", value: "3%" }] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { level: 2, name: "Weekly limit" })).toBeVisible();
    await expect(canvas.queryByRole("meter")).toBeNull();
    await expect(canvas.getByText("3%")).toBeVisible();
  },
};

export const HeadingOnly: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("heading", { name: "Weekly limit" })).toBeVisible();
    await expect(canvas.queryByText("Used")).toBeNull();
  },
};
