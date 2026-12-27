import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within } from "storybook/test";
import { ShortcutHint } from "../../shortcuts/ShortcutHint";
import { CommandStory } from "./helpers";

const meta: Meta<typeof ShortcutHint> = {
  title: "@alexgorbatchev/shadcn/components/commands/ShortcutHint",
  component: ShortcutHint,
  tags: ["autodocs", "test"],
  args: { commandId: "duplicate" },
  render: (args) => (
    <CommandStory>
      <ShortcutHint {...args} />
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof ShortcutHint>;

/** The keys of a command, wherever they need mentioning. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("img", { name: "Ctrl+D" })).toHaveTextContent("CtrlD");
  },
};

/** On a Mac, the keys carry its symbols. */
export const Mac: Story = {
  render: (args) => (
    <CommandStory platform="mac">
      <ShortcutHint {...args} />
    </CommandStory>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("img", { name: "Cmd+D" })).toBeVisible();
  },
};

/** Keys a Mac draws with a sign have an icon that is as tall as the letters beside it, and keep their name. */
export const MacDeleteKeys: Story = {
  render: () => (
    <CommandStory platform="mac">
      <ShortcutHint commandId="delete" />
    </CommandStory>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("img", { name: "Delete" })).toHaveTextContent("Del");
  },
};

/** The keys of a sequence are pressed one after the other. */
export const Sequence: Story = {
  args: { commandId: "home" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole("img", { name: "G then H" })).toHaveTextContent("GthenH");
  },
};
