import { within } from "storybook/test";
import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, waitFor, userEvent } from "storybook/test";
import { TaskCard } from "../../../../assistant-ui/elements/TaskCard.js";
const meta: Meta<typeof TaskCard> = {
  component: TaskCard,
  render: (args) => <TaskCard {...args} />,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/TaskCard",
  tags: ["autodocs", "test"],
};
export default meta;
type Story = StoryObj<typeof TaskCard>;
export const Default: Story = {
  args: {
    label: "Inspect the workspace",
    state: "working",
    children: "Read package manifests",
    result: "3 packages found",
  },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await waitFor(() => expect(canvas.getByText("3 packages found")).toBeVisible());
    const header = canvas.getByRole("button", { name: /Inspect the workspace/ });
    const chevron = header.querySelector("[data-slot='trigger-chevron']")!;
    const closedRotation = getComputedStyle(chevron).rotate;
    await userEvent.click(header);
    await waitFor(() => expect(canvas.getByText("Read package manifests")).toBeVisible());
    await waitFor(() => expect(getComputedStyle(chevron).rotate).not.toBe(closedRotation));
    await expect(canvas.getByRole("button", { name: /Inspect the workspace/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
export const Waiting: Story = {
  ...Default,
  args: { ...Default.args, state: "waiting" },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await expect(canvas.getByText("waiting", { exact: true })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /Inspect the workspace/ }));
    await expect(canvas.getByRole("button", { name: /Inspect the workspace/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
export const Done: Story = {
  ...Default,
  args: { ...Default.args, state: "done" },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await expect(canvas.getByText("done", { exact: true })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /Inspect the workspace/ }));
    await expect(canvas.getByRole("button", { name: /Inspect the workspace/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
export const Failed: Story = {
  ...Default,
  args: { ...Default.args, state: "failed" },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await expect(canvas.getByText("failed", { exact: true })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /Inspect the workspace/ }));
    await expect(canvas.getByRole("button", { name: /Inspect the workspace/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
export const Cancelled: Story = {
  ...Default,
  args: { ...Default.args, state: "cancelled" },
  play: async ({ canvasElement }) => {
    const canvas = await within(canvasElement);
    await expect(canvas.getByText("cancelled", { exact: true })).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: /Inspect the workspace/ }));
    await expect(canvas.getByRole("button", { name: /Inspect the workspace/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
  },
};
export const NothingToExpand: Story = {
  args: { label: "Inspect the workspace", state: "done", result: "3 packages found" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByText("3 packages found")).toBeVisible());
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
    await expect(canvasElement.querySelector("[data-slot='trigger-chevron']")).toBeNull();
  },
};
export const LightTheme: Story = { ...Default, globals: { theme: "light" }, play: Default.play };
export const DarkTheme: Story = { ...Default, globals: { theme: "dark" }, play: Default.play };

export const Narrow: Story = {
  ...Default,
  args: { ...Default.args, label: "Inspect service 1", meta: "explorer", state: "done" },
  globals: { density: "touch" },
  render: (args) => (
    <div className="w-54 max-w-full">
      <TaskCard {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByRole("button", { name: /Inspect service 1/ });
    const name = canvas.getByText("Inspect service 1");
    await expect(name.scrollWidth).toBeLessThanOrEqual(name.clientWidth + 1);
    await expect(name.clientHeight).toBeLessThanOrEqual(2 * parseFloat(getComputedStyle(name).lineHeight) + 1);
    await expect(header.scrollWidth).toBeLessThanOrEqual(header.clientWidth + 1);
    await userEvent.click(header);
    await expect(canvas.getByText("Read package manifests")).toBeVisible();
  },
};
