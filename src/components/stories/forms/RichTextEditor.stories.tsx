import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, within, waitFor } from "storybook/test";
import { isMacOS, isiOS } from "@tiptap/core";
import { RichTextEditor, useEditor, StarterKit } from "../../editor";
const meta: Meta<typeof RichTextEditor> = {
  title: "@alexgorbatchev/shadcn/components/forms/RichTextEditor",
  component: RichTextEditor,
  tags: ["autodocs", "test"],
  args: { label: "Description" },
  render: (args) => {
    const editor = useEditor({
      extensions: [StarterKit],
      content: "<p>Initial content</p>",
      immediatelyRender: false,
      editorProps: { attributes: { role: "textbox", "aria-label": args.label, "aria-multiline": "true" } },
    });
    return <RichTextEditor {...args} editor={editor} />;
  },
};
export default meta;
type Story = StoryObj<typeof RichTextEditor>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByRole("textbox", { name: "Description" })).toBeVisible());
    // The tools work as soon as the editor is there, before anyone has typed.
    await waitFor(() => expect(c.getByRole("button", { name: "Bold" })).not.toHaveAttribute("aria-disabled", "true"));
    const box = c.getByRole("textbox");
    const selectAll = isMacOS() || isiOS() ? "{Meta>}a{/Meta}" : "{Control>}a{/Control}";
    await userEvent.click(box);
    await userEvent.keyboard(selectAll);
    await userEvent.keyboard("Hello editor");
    await expect(box).toHaveTextContent(/^Hello editor$/);
    await userEvent.keyboard(selectAll);
    await expect(box.ownerDocument.getSelection()?.toString()).toBe("Hello editor");
    await userEvent.click(c.getByRole("button", { name: "Bold" }));
    await expect(c.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    await expect(box.querySelector("strong")).toHaveTextContent("Hello editor");
    await userEvent.click(c.getByRole("button", { name: "Undo" }));
    await expect(box.querySelector("strong")).toBeNull();
    await userEvent.click(c.getByRole("button", { name: "Redo" }));
    await expect(box.querySelector("strong")).toHaveTextContent("Hello editor");
  },
};
export const ListsAndItalic: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await waitFor(() => expect(c.getByRole("textbox")).toBeVisible());
    await userEvent.click(c.getByRole("textbox"));
    await userEvent.click(c.getByRole("button", { name: "Italic" }));
    await userEvent.type(c.getByRole("textbox"), "italic");
    await expect(c.getByRole("textbox").querySelector("em")).toHaveTextContent("italic");
    await userEvent.click(c.getByRole("button", { name: "Bullet list" }));
    await expect(c.getByRole("textbox").querySelector("ul")).not.toBeNull();
    await userEvent.click(c.getByRole("button", { name: "Numbered list" }));
    await expect(c.getByRole("textbox").querySelector("ol")).not.toBeNull();
  },
};
/** Tools that do not fit move into the More formatting menu and work the same there. */
export const NarrowToolbar: Story = {
  // Compact tools fit this column without the overflow menu.
  globals: { density: "comfortable" },
  decorators: [
    (Story) => (
      <div data-testid="column" className="w-40">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(c.getByRole("textbox")).toBeVisible());
    const box = c.getByRole("textbox");
    const toolbar = c.getByRole("toolbar", { name: "Description formatting" });
    const more = c.getByRole("button", { name: "More formatting" });
    await expect(toolbar.scrollWidth).toBeLessThanOrEqual(toolbar.clientWidth);
    await expect(more.getBoundingClientRect().right).toBeLessThanOrEqual(toolbar.getBoundingClientRect().right);
    await expect(c.getByRole("button", { name: "Bold" })).toBeVisible();
    await expect(c.queryByRole("button", { name: "Bullet list" })).toBeNull();

    await userEvent.click(box);
    await userEvent.click(more);
    const bulletList = await body.findByRole("menuitemcheckbox", { name: "Bullet list" });
    await expect(bulletList).not.toBeChecked();
    await expect(body.getByRole("menuitem", { name: "Redo" })).toHaveAttribute("aria-disabled", "true");
    await userEvent.click(bulletList);
    await expect(box.querySelector("ul")).toHaveTextContent("Initial content");
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());
    await waitFor(() => expect(box).toHaveFocus());

    await userEvent.click(more);
    await expect(await body.findByRole("menuitemcheckbox", { name: "Bullet list" })).toBeChecked();
    await userEvent.click(body.getByRole("menuitem", { name: "Undo" }));
    await waitFor(() => expect(box.querySelector("ul")).toBeNull());
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());

    // Escape changes nothing and returns to the button that opened the menu.
    await userEvent.click(more);
    await body.findByRole("menu");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(more).toHaveFocus());

    // The tools come back as soon as there is room.
    c.getByTestId("column").style.width = "30rem";
    await waitFor(() => expect(c.getByRole("button", { name: "Redo" })).toBeVisible());
    await expect(c.queryByRole("button", { name: "More formatting" })).toBeNull();
    c.getByTestId("column").style.width = "";
    await waitFor(() => expect(c.getByRole("button", { name: "More formatting" })).toBeVisible());
  },
};
export const Loading: Story = {
  render: (args) => <RichTextEditor {...args} editor={null} />,
  play: async ({ canvasElement }) => {
    for (const button of within(canvasElement).getAllByRole("button"))
      await expect(button).toHaveAttribute("aria-disabled", "true");
    const busy = canvasElement.querySelector("[aria-busy=true]");
    // The text area is already as tall as the shortest document, so nothing below it moves when the editor arrives.
    await expect(busy?.getBoundingClientRect().height).toBeGreaterThanOrEqual(128);
  },
};
