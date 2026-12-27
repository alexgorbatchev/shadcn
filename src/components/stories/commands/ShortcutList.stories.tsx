import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { CommandButton } from "../../shortcuts/CommandButton";
import { ShortcutEditor } from "../../shortcuts/ShortcutEditor";
import { ShortcutList, ShortcutListPanel } from "../../shortcuts/ShortcutList";
import { CommandStory } from "./helpers";

const meta: Meta<typeof ShortcutList> = {
  title: "@alexgorbatchev/shadcn/components/commands/ShortcutList",
  component: ShortcutList,
  tags: ["autodocs", "test"],
  render: (args) => (
    <CommandStory>
      <CommandButton commandId="shortcuts.show" variant="outline" />
      <ShortcutList {...args} />
      <ShortcutEditor />
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof ShortcutList>;

/** `?` opens the list. Switching single-key shortcuts off leaves them listed as off, and they stop working. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.keyboard("?");
    const dialog = within(await body.findByRole("dialog", { name: "Keyboard shortcuts" }));
    const section = within(dialog.getByRole("region", { name: "Go to" }));
    await waitFor(() => expect(section.getByRole("img", { name: "G then H" })).toBeVisible());
    await expect(dialog.getByRole("img", { name: "Backspace" })).toBeInTheDocument();
    const toggle = dialog.getByRole("switch", { name: "Single-key shortcuts" });
    await expect(toggle).toHaveAccessibleDescription("Shortcuts that start with a plain key, such as C.");
    await userEvent.click(toggle);
    await waitFor(() => expect(section.getByText("Off")).toBeVisible());
    await expect(dialog.getByRole("img", { name: "Ctrl+D" })).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull());
    await userEvent.keyboard("gh");
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("None");
    await userEvent.keyboard("{Control>}/{/Control}");
    await waitFor(() => expect(body.getByRole("dialog", { name: "Keyboard shortcuts" })).toBeVisible());
  },
};

/** With an editor next to it, the list leads there. */
export const LeadsToEditor: Story = {
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Keyboard shortcuts" }));
    await userEvent.click(await body.findByRole("button", { name: "Customize keyboard shortcuts…" }));
    await waitFor(() => expect(body.getByRole("dialog", { name: "Customize keyboard shortcuts" })).toBeVisible());
    await waitFor(() => expect(body.getAllByRole("dialog")).toHaveLength(1));
  },
};

/** The list on its own, for a settings or help page. */
export const Panel: Story = {
  render: () => (
    <CommandStory platform="mac">
      <ShortcutListPanel />
    </CommandStory>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getAllByRole("region")).toHaveLength(3);
    await expect(canvas.getByRole("img", { name: "Cmd+D" })).toBeVisible();
  },
};
