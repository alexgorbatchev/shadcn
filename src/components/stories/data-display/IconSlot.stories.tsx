import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { CheckIcon, CircleAlertIcon, ClockIcon } from "lucide-react";
import { expect } from "storybook/test";
import { IconSlot } from "../../IconSlot";
import { getOffsetFromFirstLine } from "../geometry";

const meta: Meta<typeof IconSlot> = {
  title: "@alexgorbatchev/shadcn/components/data-display/IconSlot",
  component: IconSlot,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "IconSlot keeps an icon or a state marker on the first line of the text beside it. Prefer `IconText` for an icon and one text. Use IconSlot in a row or grid with more columns, with `items-start`, or `items-baseline` when the row mixes text sizes.",
      },
    },
  },
  argTypes: {
    text: { control: "select", options: ["inherit", "sm", "base", "lg"] },
    line: { control: "select", options: ["text", "cap"] },
  },
};

export default meta;
type Story = StoryObj<typeof IconSlot>;

const STEPS = [
  { icon: <CheckIcon className="size-4 text-success" />, title: "Checks passed", time: "2m" },
  {
    icon: <CircleAlertIcon className="size-4 text-warning" />,
    title: "The preview needs a review before the release can continue",
    time: "8m",
  },
  { icon: <ClockIcon className="size-4 text-muted-foreground" />, title: "Publish", time: "1m" },
];

/** A row with a marker, a text that wraps, and a value at the end. */
export const RowWithMoreColumns: Story = {
  render: (args) => (
    <ul className="flex w-72 flex-col gap-2 text-sm">
      {STEPS.map(({ icon, title, time }) => (
        <li key={title} className="flex items-start gap-2">
          <IconSlot {...args}>{icon}</IconSlot>
          <span className="min-w-0 flex-1">{title}</span>
          <span className="text-muted-foreground tabular-nums">{time}</span>
        </li>
      ))}
    </ul>
  ),
  play: async ({ canvasElement }) => {
    const rows = [...canvasElement.querySelectorAll("li")];
    await expect(rows).toHaveLength(3);
    for (const row of rows) {
      const icon = row.querySelector("svg")!;
      const title = row.querySelector<HTMLElement>("[data-slot=icon-slot] + span")!;
      await expect(Math.abs(getOffsetFromFirstLine(icon, title))).toBeLessThanOrEqual(1);
    }
  },
};

/** The check fades in and out while a save runs, and the words beside it stay still. */
export const Pulsing: Story = {
  args: { pulse: true },
  render: (args) => (
    <span className="flex items-start gap-1 text-sm">
      <IconSlot {...args} data-testid="slot">
        <CheckIcon className="size-4" />
      </IconSlot>
      Saved, not sent
    </span>
  ),
  play: async ({ canvas }) => {
    const slot = canvas.getByTestId("slot");
    await expect(slot).toHaveAttribute("data-pulse");
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    await expect(getComputedStyle(slot).animationName).toBe(isReduced ? "none" : "pulse");
  },
};
