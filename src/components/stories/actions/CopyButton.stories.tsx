import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { RotateCcwIcon } from "lucide-react";
import { expect, fn, spyOn, userEvent, waitFor, within } from "storybook/test";
import { CopyButton } from "../../CopyButton";

const command = "bun add @alexgorbatchev/shadcn";

const meta: Meta<typeof CopyButton> = {
  title: "@alexgorbatchev/shadcn/components/actions/CopyButton",
  component: CopyButton,
  tags: ["autodocs", "test"],
  argTypes: {
    variant: { control: "select", options: ["default", "outline", "secondary", "ghost"] },
    size: { control: "select", options: ["default", "sm", "lg", "icon", "icon-sm"] },
  },
  args: { value: command },
  beforeEach: () => {
    // Headless browsers refuse the clipboard; the stories exercise what follows an accepted or refused write.
    const write = spyOn(navigator.clipboard, "writeText").mockResolvedValue();
    return () => write.mockRestore();
  },
};
export default meta;
type Story = StoryObj<typeof CopyButton>;

export const Default: Story = {
  args: { onCopy: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Copy" }));
    await expect(await canvas.findByRole("button", { name: "Copied" })).toHaveFocus();
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith("bun add @alexgorbatchev/shadcn");
    await expect(canvas.getByRole("status")).toHaveTextContent(/^Copied$/);
    await expect(args.onCopy).toHaveBeenCalledWith(true);
  },
};

/** A refused copy stays on the button until the next press. */
export const Refused: Story = {
  args: { label: "Copy command", onCopy: fn() },
  beforeEach: () => {
    const write = spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new DOMException("Write permission denied.", "NotAllowedError"),
    );
    return () => write.mockRestore();
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Copy command" }));
    await expect(await canvas.findByRole("button", { name: "Copy failed" })).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent(/^Copy failed$/);
    await expect(args.onCopy).toHaveBeenCalledWith(false);
  },
};

/** `failedIcon` replaces the alert icon where the button should offer another try. */
export const RefusedWithRetryIcon: Story = {
  ...Refused,
  args: { ...Refused.args, failedIcon: RotateCcwIcon },
};

/** The icon alone, named by its tooltip, for a value shown beside it. */
export const IconOnly: Story = {
  args: { size: "icon-sm", variant: "ghost", label: "Copy command" },
  render: (args) => (
    <div className="flex items-center gap-2">
      <code className="font-mono text-sm">{command}</code>
      <CopyButton {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Copy command" });
    await userEvent.hover(button);
    const page = within(canvasElement.ownerDocument.body);
    // The tooltip fades in, so it is in the page before it is visible.
    await waitFor(async () => {
      await expect(page.getByText("Copy command")).toBeVisible();
    });
    await userEvent.click(button);
    // The tooltip stays open to show the outcome, and the button keeps its name.
    await waitFor(async () => {
      await expect(page.getAllByText("Copied")).toHaveLength(2);
    });
    await expect(button).toHaveAccessibleName("Copy command");
    await expect(button).toHaveAttribute("data-copy-status", "copied");
  },
};

/** A function reads the text when the button is pressed, for text that is long or still changing. */
export const ReadOnPress: Story = {
  args: { label: "Copy report", value: fn(() => "Report\n1 failure") },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(args.value).not.toHaveBeenCalled();
    await userEvent.click(canvas.getByRole("button", { name: "Copy report" }));
    await canvas.findByRole("button", { name: "Copied" });
    await expect(navigator.clipboard.writeText).toHaveBeenCalledWith("Report\n1 failure");
  },
};
