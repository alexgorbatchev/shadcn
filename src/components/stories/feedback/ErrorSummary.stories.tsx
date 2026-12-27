import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { ErrorSummary, ErrorSummaryItem } from "../../ErrorSummary";
import { getFirstLine, getOffsetFromFirstLine } from "../geometry";

const meta: Meta<typeof ErrorSummary> = {
  title: "@alexgorbatchev/shadcn/components/feedback/ErrorSummary",
  component: ErrorSummary,
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof ErrorSummary>;

const goToDescription = fn();
const goToDeadline = fn();

export const Default: Story = {
  args: {
    title: "2 answers needed",
    children: (
      <>
        <ErrorSummaryItem onSelect={goToDescription}>
          Describe the company in one sentence: Describe the company
        </ErrorSummaryItem>
        <ErrorSummaryItem onSelect={goToDeadline}>Launch deadline: Enter a deadline</ErrorSummaryItem>
      </>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const summary = canvas.getByRole("region", { name: "2 answers needed" });
    await expect(within(summary).getByRole("heading", { level: 2, name: "2 answers needed" })).toBeVisible();
    await expect(within(summary).getAllByRole("listitem")).toHaveLength(2);
    // The icon stands on the title's line, and the title and the answers share one start.
    const heading = within(summary).getByRole("heading");
    await expect(getOffsetFromFirstLine(summary.querySelector("svg") as SVGElement, heading)).toBeLessThanOrEqual(1);
    for (const item of within(summary).getAllByRole("button"))
      await expect(getFirstLine(item).left).toBeCloseTo(getFirstLine(heading).left, 0);
    await userEvent.click(canvas.getByRole("button", { name: "Launch deadline: Enter a deadline" }));
    await expect(goToDeadline).toHaveBeenCalledOnce();
    canvas.getByRole("button", { name: /Describe the company/ }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(goToDescription).toHaveBeenCalledOnce();
  },
};

export const NestedHeading: Story = {
  args: { ...Default.args, headingLevel: 3 },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("heading", { level: 3, name: "2 answers needed" })).toBeVisible();
  },
};
