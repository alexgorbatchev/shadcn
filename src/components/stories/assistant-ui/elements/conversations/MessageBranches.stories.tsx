import { boundaryContrast, minimumBoundaryContrast } from "../../../../../../.storybook/controlBoundary";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { useState } from "react";
import { expect, fn, userEvent, within, waitFor } from "storybook/test";
import { MessageBranches } from "../../../../assistant-ui/elements/MessageBranches.js";
const meta: Meta<typeof MessageBranches> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageBranches",
  component: MessageBranches,
  tags: ["autodocs", "test"],
  args: { variants: ["First response", "Second response"], index: 0, onIndexChange: fn() },
  render: function Interactive(args) {
    const [index, setIndex] = useState(args.index);
    return (
      <MessageBranches
        {...args}
        index={index}
        onIndexChange={(nextIndex) => {
          args.onIndexChange(nextIndex);
          setIndex(nextIndex);
        }}
      />
    );
  },
};
export default meta;
type Story = StoryObj<typeof MessageBranches>;
export const Navigation: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    for (const button of canvas.getAllByRole("button")) {
      await expect(boundaryContrast(button)).toBeGreaterThanOrEqual(minimumBoundaryContrast);
    }
    const previous = canvas.getByRole("button", { name: "Show previous response" });
    const first = canvas.getByText("First response");
    await waitFor(() =>
      expect(previous.getBoundingClientRect().top - first.getBoundingClientRect().bottom).toBeLessThan(16),
    );
    await userEvent.click(previous);
    await waitFor(() => expect(canvas.getByText("Second response")).toBeVisible());
    await expect(args.onIndexChange).toHaveBeenLastCalledWith(1);
    await userEvent.click(canvas.getByRole("button", { name: "Show next response" }));
    await waitFor(() => expect(canvas.getByText("First response")).toBeVisible());
    await expect(args.onIndexChange).toHaveBeenLastCalledWith(0);
  },
};
export const RightToLeft: Story = {
  args: { dir: "rtl", variants: ["الرد الأول.", "الرد الثاني."] },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const previous = canvas.getByRole("button", { name: "Show previous response" });
    const next = canvas.getByRole("button", { name: "Show next response" });
    const count = canvas.getByText("1 / 2");
    expect(previous.getBoundingClientRect().left).toBeGreaterThan(count.getBoundingClientRect().left);
    expect(next.getBoundingClientRect().left).toBeLessThan(count.getBoundingClientRect().left);
    expect(getComputedStyle(count).direction).toBe("ltr");
    expect(getComputedStyle(next.querySelector("svg")!).rotate).toBe("180deg");
    await userEvent.click(next);
    await waitFor(() => expect(canvas.getByText("الرد الثاني.")).toBeVisible());
    await expect(canvas.getByText("2 / 2")).toBeVisible();
    await userEvent.click(previous);
    await waitFor(() => expect(canvas.getByText("الرد الأول.")).toBeVisible());
  },
};
export const Single: Story = {
  args: { variants: ["Only response"] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: "Show previous response" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: "Show next response" })).toBeDisabled();
    await waitFor(() => expect(canvas.getByText("1 / 1")).toBeVisible());
  },
};
export const Empty: Story = {
  args: { variants: [] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("0 / 0")).toBeVisible());
    await expect(canvas.getByRole("button", { name: "Show next response" })).toBeDisabled();
  },
};
export const OutOfRange: Story = {
  args: { index: 99 },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("2 / 2")).toBeVisible());
    await waitFor(() => expect(canvas.getByText("Second response")).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Show next response" }));
    await expect(args.onIndexChange).toHaveBeenLastCalledWith(0);
  },
};
