import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { CommandButton } from "../../shortcuts/CommandButton";
import { ShortcutEditor, ShortcutEditorPanel } from "../../shortcuts/ShortcutEditor";
import { getFirstLine, getOffsetFromFirstLine } from "../geometry";
import { CommandStory } from "./helpers";

const meta: Meta<typeof ShortcutEditor> = {
  title: "@alexgorbatchev/shadcn/components/commands/ShortcutEditor",
  component: ShortcutEditor,
  tags: ["autodocs", "test"],
  render: (args) => (
    <CommandStory>
      <CommandButton commandId="shortcuts.edit" variant="outline" />
      <ShortcutEditor {...args} />
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof ShortcutEditor>;

async function openEditor(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const body = within(canvasElement.ownerDocument.body);
  await userEvent.click(canvas.getByRole("button", { name: "Customize keyboard shortcuts…" }));
  const dialog = within(await body.findByRole("dialog", { name: "Customize keyboard shortcuts" }));
  return { canvas, body, dialog };
}

/** Changing a shortcut replaces it at once; the old one stops working. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const { canvas, body, dialog } = await openEditor(canvasElement);
    const home = dialog.getByRole("button", { name: "Change G then H for Go home" });
    const rename = dialog.getByText("Rename", { exact: true });
    const add = dialog.getByRole("button", { name: "Add a shortcut for Rename" });
    const row = add.closest("li")!;
    if (row.clientWidth >= 240) {
      await expect(getOffsetFromFirstLine(add, rename)).toBeLessThanOrEqual(2);
    }
    await expect(add.getBoundingClientRect().left).toBeGreaterThanOrEqual(getFirstLine(rename).right);
    await userEvent.click(home);
    const field = await dialog.findByRole("textbox", { name: "New shortcut for Go home" });
    await waitFor(() => expect(field).toHaveFocus());
    await expect(dialog.getByRole("button", { name: "Save" })).toBeDisabled();
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    await expect(field).toHaveValue("Ctrl+Enter");
    await userEvent.click(dialog.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(dialog.getByRole("button", { name: "Change Ctrl+Enter for Go home" })).toHaveFocus());
    await userEvent.click(dialog.getByRole("button", { name: "Done" }));
    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull());
    await userEvent.click(canvas.getByRole("textbox", { name: "Note" }));
    await userEvent.keyboard("{Control>}{Enter}{/Control}");
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("Went home");
  },
};

/** A shortcut another command uses can be taken over, and resetting gives both commands their own back. */
export const TakenShortcut: Story = {
  play: async ({ canvasElement }) => {
    const { body, dialog } = await openEditor(canvasElement);
    await userEvent.click(dialog.getByRole("button", { name: "Add a shortcut for Rename" }));
    const field = await dialog.findByRole("textbox", { name: "New shortcut for Rename" });
    await waitFor(() => expect(field).toHaveFocus());
    await userEvent.keyboard("{Control>}d{/Control}");
    await expect(field).toHaveAccessibleDescription(
      "Used by Duplicate (Ctrl+D). Replacing it leaves that command without it.",
    );
    await userEvent.click(dialog.getByRole("button", { name: "Replace" }));
    await waitFor(() => expect(dialog.getByRole("button", { name: "Change Ctrl+D for Rename" })).toBeVisible());
    await expect(dialog.queryByRole("button", { name: "Change Ctrl+D for Duplicate" })).toBeNull();
    await userEvent.click(dialog.getByRole("button", { name: "Reset the shortcuts for Rename" }));
    await expect(dialog.queryByRole("button", { name: "Change Ctrl+D for Rename" })).toBeNull();
    await userEvent.click(dialog.getByRole("button", { name: "Reset all…" }));
    await userEvent.click(within(await body.findByRole("alertdialog")).getByRole("button", { name: "Reset" }));
    await expect(await dialog.findByRole("button", { name: "Change Ctrl+D for Duplicate" })).toBeInTheDocument();
    await waitFor(() => expect(body.queryByRole("alertdialog")).toBeNull());
  },
};

/** Shortcuts that cannot work are refused, a shortcut can be removed, and Escape cancels without closing the dialog. */
export const RefusedShortcut: Story = {
  play: async ({ canvasElement }) => {
    const { dialog } = await openEditor(canvasElement);
    await userEvent.click(dialog.getByRole("button", { name: "Change Backspace for Delete" }));
    const field = await dialog.findByRole("textbox", { name: "New shortcut for Delete" });
    await waitFor(() => expect(field).toHaveFocus());
    await userEvent.keyboard("{Control>}w{/Control}");
    await expect(field).toBeInvalid();
    await expect(field).toHaveAccessibleDescription("The browser keeps this shortcut to itself.");
    await userEvent.keyboard("{Delete}");
    await expect(field).toHaveAccessibleDescription("This command already has that shortcut.");
    await expect(dialog.getByRole("button", { name: "Save" })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(field).not.toBeInTheDocument());
    await waitFor(() => expect(dialog.getByRole("button", { name: "Change Delete for Delete" })).toHaveFocus());
    await userEvent.click(dialog.getByRole("button", { name: "Change Backspace for Delete" }));
    await userEvent.click(await dialog.findByRole("button", { name: "Remove" }));
    await expect(dialog.queryByRole("button", { name: "Change Backspace for Delete" })).toBeNull();
  },
};

/** The filter finds commands by name, keyword or shortcut. */
export const Filter: Story = {
  play: async ({ canvasElement }) => {
    const { dialog } = await openEditor(canvasElement);
    const filter = dialog.getByRole("searchbox", { name: "Filter by name or shortcut" });
    // Options without a shortcut are listed once the filter asks for them.
    await expect(dialog.queryByText("Set color: Plum")).not.toBeInTheDocument();
    await userEvent.type(filter, "plum");
    await waitFor(() =>
      expect(dialog.getByRole("button", { name: "Add a shortcut for Set color: Plum" })).toBeVisible(),
    );
    await userEvent.clear(filter);
    await userEvent.type(filter, "ctrl+d");
    await expect(dialog.getAllByRole("listitem")).toHaveLength(1);
    await userEvent.clear(filter);
    await userEvent.type(filter, "title");
    await expect(dialog.getByRole("listitem")).toHaveTextContent("Rename");
    await userEvent.type(filter, "zzz");
    await waitFor(() => expect(dialog.getByText("No command matches “titlezzz”.")).toBeVisible());
  },
};

/** On a settings page, with sets of shortcuts to start from and single-key shortcuts off. */
export const Panel: Story = {
  render: () => (
    <CommandStory
      presets={[{ id: "vim", label: "Vim", keymap: { home: ["G G"], delete: ["X"] } }]}
      settings={{ isSingleKeyEnabled: false }}
    >
      <ShortcutEditorPanel />
    </CommandStory>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const preset = canvas.getByRole("combobox", { name: "Shortcuts to start from" });
    await expect(preset).toHaveTextContent("Default");
    // The rows and the field above them end at one edge.
    const edge = canvas.getByRole("searchbox").closest("[data-slot=search-field]") ?? canvas.getByRole("searchbox");
    const add = canvas.getByRole("button", { name: "Add a shortcut for Duplicate" });
    await expect(add.getBoundingClientRect().right).toBeCloseTo(edge.getBoundingClientRect().right, 0);
    const list = add.closest("ul")!;
    const previousWidth = list.style.width;
    try {
      list.style.width = "256px";
      await expect(getOffsetFromFirstLine(add, canvas.getByText("Duplicate", { exact: true }))).toBeLessThanOrEqual(2);
      // The larger hit targets extend into the padding beside the list.
      const bounds = list.getBoundingClientRect();
      for (const button of within(list).getAllByRole("button")) {
        const box = button.getBoundingClientRect();
        expect(box.left).toBeGreaterThanOrEqual(bounds.left);
        expect(box.right).toBeLessThanOrEqual(bounds.right);
      }
    } finally {
      list.style.width = previousWidth;
    }
    const optionCommand = canvas.getByText("Set color", { exact: true });
    const optionAdd = canvas.getByRole("button", { name: "Add a shortcut for Set color" });
    await expect(getOffsetFromFirstLine(optionAdd, optionCommand)).toBeLessThanOrEqual(2);
    const root = canvasElement.ownerDocument.documentElement;
    const previous = root.style.fontSize;
    try {
      root.style.fontSize = "200%";
      const command = canvas.getByText("Duplicate", { exact: true });
      if (add.closest("li")!.clientWidth >= 320) {
        expect(getOffsetFromFirstLine(add, command)).toBeLessThanOrEqual(2);
      }
      for (const control of [add, preset, edge]) {
        const icon = control.querySelector("svg")!;
        expect(icon.getBoundingClientRect().height + 4).toBeLessThanOrEqual(control.getBoundingClientRect().height);
      }
    } finally {
      root.style.fontSize = previous;
    }
    await userEvent.click(preset);
    await userEvent.click(await body.findByRole("option", { name: "Vim" }));
    await waitFor(() => expect(canvas.getByRole("button", { name: "Change X for Delete" })).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Add a shortcut for Duplicate" }));
    const field = await canvas.findByRole("textbox", { name: "New shortcut for Duplicate" });
    await waitFor(() => expect(field).toHaveFocus());
    await userEvent.keyboard("p");
    await expect(field).toHaveAccessibleDescription(
      "Single-key shortcuts are off, so this one works once you turn them on.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(field).not.toBeInTheDocument());
  },
};
