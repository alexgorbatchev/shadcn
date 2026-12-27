import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { ThreadPrimitive } from "@assistant-ui/react";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { ToolGroupRoot, ToolGroupTrigger, ToolGroupContent } from "../../../../assistant-ui/native/ToolGroup.js";
import { NativeRuntimeFixture } from "../helpers.js";
const meta: Meta<typeof ToolGroupRoot> = {
  component: ToolGroupRoot,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/native/tools-approvals/ToolGroup",
  tags: ["autodocs", "test"],
  args: { onOpenChange: fn() },
  render: (args) => (
    <NativeRuntimeFixture>
      <ThreadPrimitive.Root>
        <ThreadPrimitive.Viewport>
          <ToolGroupRoot {...args}>
            <ToolGroupTrigger count={2} />
            <ToolGroupContent>Inspected documentation and service status.</ToolGroupContent>
          </ToolGroupRoot>
        </ThreadPrimitive.Viewport>
      </ThreadPrimitive.Root>
    </NativeRuntimeFixture>
  ),
};
export default meta;
type Story = StoryObj<typeof ToolGroupRoot>;
export const Disclosure: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "2 tool calls" });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    // Closed, the whole framed header is the trigger: only the one-pixel frame is left around it.
    const frame = trigger.closest("[data-slot='tool-group-root']")!.getBoundingClientRect();
    const target = trigger.getBoundingClientRect();
    await expect(target.top - frame.top).toBeLessThanOrEqual(1.5);
    await expect(frame.bottom - target.bottom).toBeLessThanOrEqual(1.5);
    await expect(target.left - frame.left).toBeLessThanOrEqual(1.5);
    await expect(frame.right - target.right).toBeLessThanOrEqual(1.5);
    const chevron = trigger.querySelector("[data-slot='trigger-chevron']")!;
    const closedRotation = getComputedStyle(chevron).rotate;
    await userEvent.click(trigger);
    await waitFor(() => expect(getComputedStyle(chevron).rotate).not.toBe(closedRotation));
    await waitFor(() => expect(canvas.getByText("Inspected documentation and service status.")).toBeVisible());
    await expect(args.onOpenChange).toHaveBeenCalledWith(true);
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"));
    await expect(args.onOpenChange).toHaveBeenLastCalledWith(false);
  },
};
export const ControlledOpen: Story = {
  args: { open: true, variant: "muted" },
  play: async ({ args, canvasElement }) => {
    const trigger = within(canvasElement).getByRole("button", { name: "2 tool calls" });
    await userEvent.click(trigger);
    await expect(args.onOpenChange).toHaveBeenCalledWith(false);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};
