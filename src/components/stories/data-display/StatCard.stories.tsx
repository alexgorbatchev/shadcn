import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { StatCard } from "../../StatCard";
import { ButtonLink } from "../../ButtonLink";
const meta: Meta<typeof StatCard> = {
  title: "@alexgorbatchev/shadcn/components/data-display/StatCard",
  component: StatCard,
  tags: ["autodocs", "test"],
  args: {
    label: "Revenue",
    value: "$24,580",
    change: "+12%",
    changeIntent: "positive",
    description: "Compared with the previous month.",
    children: (
      <ButtonLink href="#revenue" size="inline" variant="link" className="underline">
        View revenue report
      </ButtonLink>
    ),
  },
};
export default meta;
type Story = StoryObj<typeof StatCard>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Revenue")).toHaveTextContent("$24,580");
    await expect(canvas.getByText("+12%")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "View revenue report" })).toHaveAttribute("href", "#revenue");
  },
};
export const Decrease: Story = {
  args: { change: "-5%", changeIntent: "negative", children: undefined, description: undefined },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText("Revenue")).toHaveTextContent("-5%");
  },
};
export const Neutral: Story = {
  args: { change: "No change", changeIntent: "neutral" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("No change")).toBeVisible();
  },
};
export const Loading: Story = {
  args: { loading: true, change: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByLabelText("Revenue")).toHaveAttribute("aria-busy", "true");
    await expect(canvas.getByLabelText("Loading Revenue")).toBeVisible();
    await expect(canvas.queryByText("$24,580")).not.toBeInTheDocument();
  },
};
/** Cards in a row line their values up, whatever the length of their descriptions. */
export const Row: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-3">
      <StatCard label="Short" value="1" />
      <StatCard label="Medium" value="2" description="One line." />
      <StatCard label="Long" value="3" description="A description that needs several lines in a card this narrow." />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const tops = ["1", "2", "3"].map((value) => canvas.getByText(value).getBoundingClientRect().top);
    await expect(Math.max(...tops) - Math.min(...tops)).toBeLessThanOrEqual(1);
  },
};
