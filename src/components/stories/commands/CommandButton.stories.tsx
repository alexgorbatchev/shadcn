import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { CommandButton } from "../../shortcuts/CommandButton";
import { CommandStory } from "./helpers";

const meta: Meta<typeof CommandButton> = {
  title: "@alexgorbatchev/shadcn/components/commands/CommandButton",
  component: CommandButton,
  tags: ["autodocs", "test"],
  args: { commandId: "delete", variant: "outline" },
  render: (args) => (
    <CommandStory>
      <div>
        <CommandButton {...args} />
      </div>
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof CommandButton>;

/** The name, the keys and the reason it cannot run come from the command, and change with it. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Delete" });
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(button).toHaveAccessibleDescription("Select a part first");
    await userEvent.click(canvas.getByRole("button", { name: "Wheel" }));
    await userEvent.click(canvas.getByRole("button", { name: "Roof" }));
    await expect(button).toHaveAccessibleName("Delete 2 parts");
    await expect(button).toHaveAttribute("aria-keyshortcuts", "Delete Backspace");
    await userEvent.click(button);
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("Deleted 2 parts");
  },
};

/** An icon button is named by its command and shows the name and keys in a tooltip. */
export const Icon: Story = {
  args: { size: "icon" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Wheel" }));
    await userEvent.hover(canvas.getByRole("button", { name: "Delete 1 part" }));
    await waitFor(() => expect(body.getByText("Delete 1 part")).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Delete 1 part" }));
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("Deleted 1 part");
  },
};

/** A command that is not offered has no button. */
export const NotOffered: Story = {
  args: { commandId: "missing" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getAllByRole("button")).toHaveLength(3);
  },
};
