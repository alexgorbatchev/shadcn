import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";
import { ErrorAlert } from "../../ErrorAlert";

const meta: Meta<typeof ErrorAlert> = {
  title: "@alexgorbatchev/shadcn/components/feedback/ErrorAlert",
  component: ErrorAlert,
  tags: ["autodocs", "test"],
  args: { title: "Could not load jobs", children: "The server did not answer. Check that it is running." },
};
export default meta;
type Story = StoryObj<typeof ErrorAlert>;

export const WithRetry: Story = {
  args: { onRetry: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "Could not load jobsThe server did not answer. Check that it is running.Try again",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Try again" }));
    await expect(args.onRetry).toHaveBeenCalledOnce();
  },
};

export const Retrying: Story = {
  args: { onRetry: fn(), isRetrying: true },
  play: async ({ canvasElement, args }) => {
    const button = within(canvasElement).getByRole("button", { name: "Try again" });
    await expect(button).toHaveAttribute("aria-disabled", "true");
    // Keyboard focus stays on the button while the retry runs, and a second press does nothing.
    button.focus();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onRetry).not.toHaveBeenCalled();
  },
};

/** Starting the retry swaps the icon without moving the label or resizing the button. */
export const RetryKeepsItsSize: Story = {
  args: { onRetry: fn() },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <ErrorAlert {...args} />
      <ErrorAlert {...args} isRetrying />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const widths = within(canvasElement)
      .getAllByRole("button", { name: "Try again" })
      .map((button) => button.getBoundingClientRect().width);
    await expect(widths).toHaveLength(2);
    await expect(widths[1]).toBe(widths[0]);
  },
};

/** Without a retry, for a failure the reader has to fix elsewhere. */
export const MessageOnly: Story = {
  args: { title: "This link has expired", children: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("alert")).toHaveTextContent(/^This link has expired$/);
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const Compact: Story = { ...WithRetry, args: { onRetry: fn(), density: "compact" } };
