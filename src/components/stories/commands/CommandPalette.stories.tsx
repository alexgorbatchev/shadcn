import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { CommandPalette } from "../../command-palette/CommandPalette";
import { CommandButton } from "../../shortcuts/CommandButton";
import { CommandStory } from "./helpers";

const meta: Meta<typeof CommandPalette> = {
  title: "@alexgorbatchev/shadcn/components/commands/CommandPalette",
  component: CommandPalette,
  tags: ["autodocs", "test"],
  render: (args) => (
    <CommandStory>
      <CommandButton commandId="palette.open" variant="outline" />
      <CommandPalette {...args} />
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof CommandPalette>;

function getQueries(canvasElement: HTMLElement) {
  return { canvas: within(canvasElement), body: within(canvasElement.ownerDocument.body) };
}

/** Opens with its shortcut, finds a command by part of its name and runs it on Enter. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const { canvas, body } = getQueries(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Wheel" }));
    await userEvent.click(canvas.getByRole("textbox", { name: "Note" }));
    await userEvent.keyboard("{Control>}k{/Control}");
    const input = await body.findByRole("combobox", { name: "Search commands" });
    await waitFor(() => expect(input).toHaveFocus());
    await waitFor(() => expect(body.getByRole("group", { name: "Edit" })).toBeVisible());
    await userEvent.keyboard("dupl");
    const option = body.getByRole("option", { name: "Duplicate" });
    await expect(option).toHaveAttribute("aria-selected", "true");
    await waitFor(() => expect(input).toHaveAttribute("aria-activedescendant", option.id));
    await userEvent.keyboard("{Enter}");
    await waitFor(() => expect(canvas.getByLabelText("Last action")).toHaveTextContent("Duplicated 1 part"));
    await expect(body.queryByRole("dialog")).toBeNull();
    await expect(canvas.getByRole("textbox", { name: "Note" })).toHaveFocus();
  },
};

/** The shortcut that opened the palette closes it. */
export const Toggles: Story = {
  play: async ({ canvasElement }) => {
    const { body } = getQueries(canvasElement);
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.queryByRole("dialog")).toBeNull());
  },
};

/** Commands that cannot run stay listed with the reason, which Enter reads out. */
export const Unavailable: Story = {
  play: async ({ canvasElement }) => {
    const { canvas, body } = getQueries(canvasElement);
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("dupl");
    const option = body.getByRole("option", { name: /^Duplicate/ });
    await expect(option).toHaveAttribute("aria-disabled", "true");
    await expect(option).toHaveAccessibleDescription("Select a part first");
    await userEvent.keyboard("{Enter}");
    await expect(await canvas.findByText("Select a part first")).toBeInTheDocument();
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("None");
    await waitFor(() => expect(body.getByRole("dialog")).toBeVisible());
  },
};

/** A command with options lists them as a second step. Backspace in the empty field leads back. */
export const Options: Story = {
  play: async ({ canvasElement }) => {
    const { canvas, body } = getQueries(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Door" }));
    await userEvent.keyboard("c");
    const input = await body.findByRole("combobox", { name: "Set color" });
    await waitFor(() => expect(input).toHaveFocus());
    await userEvent.keyboard("{Backspace}");
    await expect(await body.findByRole("option", { name: "Go home" })).toBeInTheDocument();
    await userEvent.keyboard("color co{Enter}");
    await waitFor(() => expect(canvas.getByLabelText("Last action")).toHaveTextContent("Painted 1 part coral"));
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.getByRole("combobox")).toHaveFocus());
    // The chevron between a command and its option is decorative.
    const recent = within(body.getByRole("group", { name: "Recent" }));
    await waitFor(() => expect(recent.getByRole("option", { name: "Set color Coral" })).toBeVisible());
    await userEvent.keyboard("set col");
    await userEvent.click(body.getByRole("option", { name: "Set color" }));
    await waitFor(() => expect(body.getByRole("button", { name: "Back to all commands" })).toBeVisible());
    await expect(body.getAllByRole("option")).toHaveLength(12);
  },
};

/** An app's own content appears under its heading once it is found. */
export const AppContent: Story = {
  args: { placeholder: "Search commands and drawings…", searchDelay: 0 },
  play: async ({ canvasElement }) => {
    const { canvas, body } = getQueries(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Search commands" }));
    await waitFor(() => expect(body.getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("house");
    const drawings = await body.findByRole("group", { name: "Drawings" });
    await expect(within(drawings).getAllByRole("option")).toHaveLength(2);
    await waitFor(() =>
      expect(body.getByRole("option", { name: "Greenhouse" })).toHaveAttribute("aria-selected", "true"),
    );
    await userEvent.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(canvas.getByLabelText("Last action")).toHaveTextContent("Opened Tree house"));
  },
};

/** A search that fails says which content is missing, and the commands stay usable. */
export const FailedSearch: Story = {
  args: { searchDelay: 0 },
  play: async ({ canvasElement }) => {
    const { body } = getQueries(canvasElement);
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("offline");
    await waitFor(() => expect(body.getByText("Could not search Drawings.")).toBeVisible());
    await userEvent.clear(body.getByRole("combobox"));
    await userEvent.keyboard("zzz");
    await waitFor(() => expect(body.getByText("Nothing matches “zzz”")).toBeVisible());
  },
};

/** An app can draw the rows and the empty message itself. */
export const CustomRows: Story = {
  args: {
    title: "What next?",
    renderItem: ({ entry }) => (
      <span className="flex-1">
        {entry.group}: <strong>{entry.label}</strong>
      </span>
    ),
    renderEmpty: () => "Try another word.",
  },
  play: async ({ canvasElement }) => {
    const { body } = getQueries(canvasElement);
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.getByRole("combobox", { name: "What next?" })).toHaveFocus());
    await waitFor(() => expect(body.getByRole("option", { name: "Go to: Go home" })).toBeVisible());
    await userEvent.keyboard("zzz");
    await waitFor(() => expect(body.getByText("Try another word.")).toBeVisible());
  },
};
