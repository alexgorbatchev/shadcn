import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { DiffViewerFile } from "../../../../assistant-ui/elements/DiffViewerFile.js";
const meta: Meta<typeof DiffViewerFile> = {
  component: DiffViewerFile,
  title: "@alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerFile",
  tags: ["autodocs", "test"],
  args: { role: "group", "aria-label": "Changed file", children: "review.ts" },
};
export default meta;
type Story = StoryObj<typeof DiffViewerFile>;
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("group", { name: "Changed file" })).toHaveTextContent("review.ts");
  },
};
export const CompactDark: Story = { ...Default, globals: { theme: "dark", density: "compact" }, play: Default.play };
export const ComfortableLight: Story = {
  ...Default,
  globals: { theme: "light", density: "comfortable" },
  play: Default.play,
};
