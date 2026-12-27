import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { CommandPalette } from "../../command-palette/CommandPalette";
import { CommandProvider } from "../../shortcuts/CommandProvider";
import { ShortcutEditor } from "../../shortcuts/ShortcutEditor";
import { ShortcutList } from "../../shortcuts/ShortcutList";
import { CommandStory } from "./helpers";

const meta: Meta<typeof CommandProvider> = {
  title: "@alexgorbatchev/shadcn/components/commands/CommandProvider",
  component: CommandProvider,
  tags: ["autodocs", "test"],
  render: () => (
    <CommandStory>
      <CommandPalette />
      <ShortcutList />
      <ShortcutEditor />
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof CommandProvider>;

/** Runs shortcuts for the app inside it, and says why one that was tried did not run. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const action = canvas.getByLabelText("Last action");
    await userEvent.keyboard("{Delete}");
    await expect(await canvas.findByText("Select a part first")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Wheel" }));
    await userEvent.keyboard("{Delete}");
    await expect(action).toHaveTextContent("Deleted 1 part");
    await userEvent.keyboard("gh");
    await expect(action).toHaveTextContent("Went home");
    const user = userEvent.setup();
    await user.keyboard("{w>}");
    await expect(canvas.getByLabelText("Walking")).toHaveTextContent("Yes");
    await user.keyboard("{/w}");
    await expect(canvas.getByLabelText("Walking")).toHaveTextContent("No");
    const note = canvas.getByRole("textbox", { name: "Note" });
    await userEvent.type(note, "w gh");
    await expect(note).toHaveValue("w gh");
    await expect(canvas.getByLabelText("Walking")).toHaveTextContent("No");
  },
};

/** The palette, the list and the editor are commands too, so each can be found from the palette. */
export const Everything: Story = {
  play: async ({ canvasElement }) => {
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.keyboard("{Control>}k{/Control}");
    await waitFor(() => expect(body.getByRole("combobox")).toHaveFocus());
    await userEvent.keyboard("customize{Enter}");
    await waitFor(() => expect(body.getByRole("dialog", { name: "Customize keyboard shortcuts" })).toBeVisible());
  },
};
