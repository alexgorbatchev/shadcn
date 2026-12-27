import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within, waitFor } from "storybook/test";
import { MemoryChips } from "../../../../assistant-ui/elements/MemoryChips.js";
import { expectInside } from "../geometry.js";
const meta: Meta<typeof MemoryChips> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/context/MemoryChips",
  component: MemoryChips,
  tags: ["autodocs", "test"],
  args: {
    chips: [
      { id: "language", text: "Prefers TypeScript", change: "added" },
      { id: "theme", text: "Uses the dark theme", change: "updated" },
      { id: "editor", text: "Uses Neovim", change: "existing" },
    ],
    onForget: fn(),
  },
};
export default meta;
type Story = StoryObj<typeof MemoryChips>;
export const Changes: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Memory · 2 changes")).toBeVisible());
    await waitFor(() => {
      for (const change of ["Added:", "Updated:", "Saved:"]) expect(canvas.getByText(change)).toBeVisible();
    });
    for (const button of canvas.getAllByRole("button")) await expectInside(button, button.parentElement!);
    await userEvent.click(canvas.getByRole("button", { name: 'Forget "Prefers TypeScript"' }));
    await expect(args.onForget).toHaveBeenCalledTimes(1);
    await expect(args.onForget).toHaveBeenCalledWith("language");
    await waitFor(() => expect(canvas.getByText("Uses Neovim")).toBeVisible());
  },
};
export const Touch: Story = { ...Changes, globals: { density: "touch" }, play: Changes.play };
export const Existing: Story = {
  args: { chips: [{ id: "editor", text: "Uses Neovim", change: "existing" }], onForget: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Memory")).toBeVisible());
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    const text = canvas.getByText("Uses Neovim");
    const label = text.getBoundingClientRect();
    const chip = text.parentElement!.getBoundingClientRect();
    await expect(label.left - chip.left).toBeCloseTo(chip.right - label.right, 0);
  },
};
export const Empty: Story = {
  args: { chips: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("Memory")).toBeVisible());
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
