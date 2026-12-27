import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { ActionsMenu } from "../../ActionsMenu";
import { CommandMenuItems } from "../../shortcuts/CommandMenuItems";
import { CommandStory } from "./helpers";

const meta: Meta<typeof CommandMenuItems> = {
  title: "@alexgorbatchev/shadcn/components/commands/CommandMenuItems",
  component: CommandMenuItems,
  tags: ["autodocs", "test"],
  args: { sections: [["duplicate", "rename", "color"], ["missing"], ["delete"]] },
  render: (args) => (
    <CommandStory>
      <div>
        <ActionsMenu label="Part actions" size="sm" variant="outline" items={<CommandMenuItems {...args} />} />
      </div>
    </CommandStory>
  ),
};
export default meta;
type Story = StoryObj<typeof CommandMenuItems>;

/** Items take their name, keys and icon from their command; a section with nothing on offer is left out. */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Wheel" }));
    await userEvent.click(canvas.getByRole("button", { name: "Part actions" }));
    const item = await body.findByRole("menuitem", { name: "Duplicate" });
    await expect(item).toHaveAttribute("aria-keyshortcuts", "Control+D");
    await expect(body.getAllByRole("separator")).toHaveLength(1);
    await userEvent.click(item);
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("Duplicated 1 part");
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());
  },
};

/** An item that cannot run shows why, and choosing it reads the reason out. */
export const Unavailable: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Part actions" }));
    const item = await body.findByRole("menuitem", { name: /^Duplicate/ });
    await expect(item).toHaveAccessibleDescription("Select a part first");
    await userEvent.click(item);
    await expect(await canvas.findByText("Select a part first")).toBeInTheDocument();
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("None");
  },
};

/** Options become a submenu, with a filter when there are more than fit. */
export const Options: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(canvas.getByRole("button", { name: "Wheel" }));
    await userEvent.click(canvas.getByRole("button", { name: "Part actions" }));
    const trigger = await body.findByRole("menuitem", { name: "Set color" });
    // The keyboard opens it with the filter focused; a pointer leaves the focus on the item it is over.
    await waitFor(() => {
      trigger.focus();
      return expect(trigger).toHaveFocus();
    });
    await userEvent.keyboard("{ArrowRight}");
    const filter = await body.findByRole("searchbox", { name: "Filter Set color" });
    await waitFor(() => expect(body.getByText("2 more, type to narrow")).toBeVisible());
    await waitFor(() => expect(filter).toHaveFocus());
    await userEvent.keyboard("pl");
    await waitFor(() => expect(body.queryByRole("menuitem", { name: "Amber" })).toBeNull());
    await userEvent.click(body.getByRole("menuitem", { name: "Plum" }));
    await expect(canvas.getByLabelText("Last action")).toHaveTextContent("Painted 1 part plum");
  },
};
