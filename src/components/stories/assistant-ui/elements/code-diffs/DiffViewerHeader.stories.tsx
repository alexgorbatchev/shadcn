import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { DiffViewerHeader } from "../../../../assistant-ui/elements/DiffViewerHeader.js";
import { expectInOrder } from "../geometry.js";
const meta: Meta<typeof DiffViewerHeader> = {
  component: DiffViewerHeader,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerHeader",
  tags: ["autodocs", "test"],
  args: {
    oldName: "before.ts",
    newName: "after.ts",
    additions: 1,
    deletions: 2,
    showIcon: true,
    copyText: "changed lines",
  },
};
export default meta;
type Story = StoryObj<typeof DiffViewerHeader>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("before.ts")).toBeVisible();
    await expect(canvas.getByText("after.ts")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Copy diff of after.ts" })).toBeEnabled();
    // Every label rests on one baseline, which a zero-height inline box reveals.
    const baselines = [
      canvas.getByText("TS"),
      canvas.getByText("after.ts"),
      canvas.getByText("+1"),
      canvas.getByText("−2"),
    ].map((label) => {
      const probe = label.ownerDocument.createElement("span");
      probe.style.display = "inline-block";
      label.append(probe);
      const { bottom } = probe.getBoundingClientRect();
      probe.remove();
      return bottom;
    });
    await expect(Math.max(...baselines) - Math.min(...baselines)).toBeLessThanOrEqual(0.5);
  },
};
export const ShadcnPreset: Story = { ...Default, globals: { preset: "shadcn" }, play: Default.play };
/** A viewer that needs more in its header, such as a count of kept hunks, adds it before the copy button. */
export const ExtraContent: Story = {
  args: { children: <span>2 kept</span> },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectInOrder(
      canvas.getByText("−2"),
      canvas.getByText("2 kept"),
      canvas.getByRole("button", { name: "Copy diff of after.ts" }),
    );
  },
};
export const CompactDark: Story = { ...Default, globals: { theme: "dark", density: "compact" }, play: Default.play };
export const ComfortableLight: Story = {
  ...Default,
  globals: { theme: "light", density: "comfortable" },
  play: Default.play,
};
export const OriginalNameOnly: Story = {
  render: () => <DiffViewerHeader oldName="removed.ts" deletions={4} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("removed.ts")).toBeVisible();
    await expect(canvas.getByText("−4")).toBeVisible();
    await expect(canvas.queryByRole("button")).not.toBeInTheDocument();
  },
};
export const NewNameOnly: Story = {
  render: () => <DiffViewerHeader newName="new.ts" />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("new.ts")).toBeVisible();
  },
};
export const NoFilename: Story = {
  render: () => <DiffViewerHeader />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByTestId("DiffViewerHeader")).not.toBeInTheDocument();
  },
};
