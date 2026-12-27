import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, fn, userEvent, within } from "storybook/test";

import { ApprovalCard } from "../../../../assistant-ui/elements/ApprovalCard.js";

const meta: Meta<typeof ApprovalCard> = {
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ApprovalCard",
  component: ApprovalCard,
  tags: ["autodocs", "test"],
  args: {
    state: "request",
    title: "Update the selected component",
    subtitle: "Codex requests permission",
    command: "Apply the layout change",
    onAllowOnce: fn(),
    onAlwaysAllow: fn(),
    onDeny: fn(),
  },
};

export default meta;
type Story = StoryObj<typeof ApprovalCard>;

export const Request: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Allow once" }));
    await expect(args.onAllowOnce).toHaveBeenCalledTimes(1);
    await expect(args.onAlwaysAllow).not.toHaveBeenCalled();
    await expect(args.onDeny).not.toHaveBeenCalled();
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    title: "Remove the selected element",
    description: "Remove the selected element from the page layout.",
    command: undefined,
    allowOnceLabel: "Remove element",
    alwaysAllowLabel: "Always allow removal",
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("group", { name: "Remove the selected element" })).toHaveAccessibleDescription(
      "Remove the selected element from the page layout.",
    );
    const confirm = canvas.getByRole("button", { name: "Remove element" });
    const deny = canvas.getByRole("button", { name: "Deny" });
    const always = canvas.getByRole("button", { name: "Always allow removal" });
    await expect(confirm).toBeEnabled();
    if (canvas.getByRole("group").getBoundingClientRect().width >= 360) {
      await expect(confirm.getBoundingClientRect().top).toBe(deny.getBoundingClientRect().top);
      await expect(always.getBoundingClientRect().top).toBe(deny.getBoundingClientRect().top);
    }
    await userEvent.click(deny);
    await expect(args.onDeny).toHaveBeenCalledTimes(1);
    await expect(args.onAllowOnce).not.toHaveBeenCalled();
  },
};

export const AllowForSession: Story = {
  args: { onAllowForSession: fn(), onAlwaysAllow: undefined },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.queryByRole("button", { name: "Always allow" })).not.toBeInTheDocument();
    const deny = canvas.getByRole("button", { name: "Deny" });
    const session = canvas.getByRole("button", { name: "Allow for session" });
    const once = canvas.getByRole("button", { name: "Allow once" });
    if (canvas.getByRole("group").getBoundingClientRect().width >= 360) {
      await expect(once.getBoundingClientRect().top).toBe(deny.getBoundingClientRect().top);
      await expect(session.getBoundingClientRect().top).toBe(deny.getBoundingClientRect().top);
    }
    await userEvent.tab();
    await expect(deny).toHaveFocus();
    await userEvent.tab();
    await expect(session).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(args.onAllowForSession).toHaveBeenCalledTimes(1);
    await expect(args.onAllowOnce).not.toHaveBeenCalled();
    await expect(args.onDeny).not.toHaveBeenCalled();
  },
};

export const Running: Story = {
  args: { state: "running" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toHaveTextContent("Approved, running");
    await expect(canvas.queryByText("Codex requests permission")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const Done: Story = {
  args: {
    state: "done",
    title: "Updated the selected component",
    command: undefined,
    details: [{ label: "File", value: "src/Layout.tsx" }],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toHaveTextContent("Finished");
    await expect(canvas.queryByText("Codex requests permission")).not.toBeInTheDocument();
    await expect(canvas.getByText("src/Layout.tsx")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const Denied: Story = {
  args: { state: "denied", statusLabel: "Change declined" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toHaveTextContent("Change declined");
    await expect(canvas.queryByText("Codex requests permission")).not.toBeInTheDocument();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};

export const LightTheme: Story = { ...Request, globals: { theme: "light" } };
export const DarkTheme: Story = { ...Request, globals: { theme: "dark" } };
