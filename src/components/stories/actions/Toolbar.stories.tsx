import type { Meta, StoryObj } from "storybook-react-rsbuild";
import {
  ArchiveIcon,
  BoldIcon,
  CircleHelpIcon,
  CopyIcon,
  InboxIcon,
  PanelRightIcon,
  PlusIcon,
  Redo2Icon,
  SearchIcon,
  Undo2Icon,
} from "lucide-react";
import { useState } from "react";
import { expect, fn, waitFor, within } from "storybook/test";
import { Input } from "../../Input";
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator } from "../../Toolbar";
const meta: Meta<typeof Toolbar> = {
  title: "@alexgorbatchev/shadcn/components/actions/Toolbar",
  component: Toolbar,
  tags: ["autodocs", "test"],
  args: { "aria-label": "Document actions" },
  render: (args) => (
    <Toolbar {...args}>
      <ToolbarGroup aria-label="Editing">
        <ToolbarButton onClick={fn()}>
          <Undo2Icon data-icon="inline-start" />
          Undo
        </ToolbarButton>
        <ToolbarButton>
          <Redo2Icon data-icon="inline-start" />
          Redo
        </ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarInput aria-label="Document title" defaultValue="Untitled" />
      <ToolbarLink href="#toolbar-help">
        <CircleHelpIcon data-icon="inline-start" />
        Help
      </ToolbarLink>
    </Toolbar>
  ),
};
export default meta;
type Story = StoryObj<typeof Toolbar>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const undo = canvas.getByRole("button", { name: "Undo" });
    await userEvent.click(undo);
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("button", { name: "Redo" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("textbox", { name: "Document title" })).toHaveFocus();
    await expect(canvas.getByRole("link", { name: "Help" })).toHaveAttribute("href", "#toolbar-help");
    await userEvent.type(canvas.getByRole("textbox", { name: "Document title" }), " report");
    await expect(canvas.getByRole("textbox", { name: "Document title" })).toHaveValue("Untitled report");
  },
};
export const Vertical: Story = {
  args: { orientation: "vertical" },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("button", { name: "Redo" })).toHaveFocus();
    await expect(canvas.getByRole("toolbar", { name: "Document actions" })).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  },
};
/** A vertical list of tools in a narrow side panel: each tool spans the panel and starts its label at the same edge. */
export const VerticalTools: Story = {
  render: (args) => (
    <div className="w-64">
      <Toolbar {...args} aria-label="Pages tools" orientation="vertical" variant="plain">
        <ToolbarGroup>
          <ToolbarButton>
            <SearchIcon aria-hidden="true" data-icon="inline-start" />
            Find a page…
          </ToolbarButton>
          <ToolbarButton aria-pressed>
            <InboxIcon aria-hidden="true" data-icon="inline-start" />
            Needs you
          </ToolbarButton>
          <ToolbarButton>
            <PlusIcon aria-hidden="true" data-icon="inline-start" />
            New project
          </ToolbarButton>
          <ToolbarButton>
            <ArchiveIcon aria-hidden="true" data-icon="inline-start" />
            Show archived
          </ToolbarButton>
        </ToolbarGroup>
      </Toolbar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const boxes = ["Find a page…", "Needs you", "New project", "Show archived"].map((name) =>
      canvas.getByRole("button", { name }).getBoundingClientRect(),
    );
    const toolbar = canvas.getByRole("toolbar", { name: "Pages tools" }).getBoundingClientRect();
    await expect(new Set(boxes.map((box) => box.left))).toEqual(new Set([toolbar.left]));
    await expect(new Set(boxes.map((box) => box.width))).toEqual(new Set([toolbar.width]));
    // Each label starts at its button's leading padding, not centred in the row.
    const label = canvas.getByRole("button", { name: "Show archived" });
    await expect(getComputedStyle(label).justifyContent).toBe("flow-start");
  },
};
const undo = fn();
const duplicate = fn();
/**
 * Controls that do not fit move into a menu at the toolbar's end, the last ones first, with their icon, state and
 * action. The text field stays and keeps room for its value. Drag the corner to give the toolbar more or less room.
 */
export const Overflow: Story = {
  args: { overflowLabel: "More document actions" },
  render: function Render(args) {
    const [isBold, setIsBold] = useState(true);
    const [hasPreview, setHasPreview] = useState(false);
    return (
      <div data-testid="column" className="w-96 max-w-full resize-x overflow-hidden p-1">
        <Toolbar {...args}>
          <ToolbarGroup aria-label="History">
            <ToolbarButton size="icon" variant="ghost" aria-label="Undo" onClick={undo}>
              <Undo2Icon />
            </ToolbarButton>
            <ToolbarButton size="icon" variant="ghost" aria-label="Redo" disabled>
              <Redo2Icon />
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarInput aria-label="Document title" defaultValue="Quarterly report" />
          <ToolbarSeparator />
          <ToolbarGroup aria-label="Format">
            <ToolbarButton
              size="icon"
              variant="ghost"
              aria-label="Bold"
              aria-pressed={isBold}
              onClick={() => setIsBold(!isBold)}
            >
              <BoldIcon />
            </ToolbarButton>
            <ToolbarButton aria-pressed={hasPreview} onClick={() => setHasPreview(!hasPreview)}>
              <PanelRightIcon data-icon="inline-start" />
              Preview
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarButton onClick={duplicate}>
            <CopyIcon data-icon="inline-start" />
            Duplicate
          </ToolbarButton>
          <ToolbarLink href="#toolbar-help">
            <CircleHelpIcon data-icon="inline-start" />
            Help
          </ToolbarLink>
        </Toolbar>
      </div>
    );
  },
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const column = canvas.getByTestId("column");
    const toolbar = canvas.getByRole("toolbar", { name: "Document actions" });
    const title = canvas.getByRole<HTMLInputElement>("textbox", { name: "Document title" });
    const getMore = (): HTMLElement => canvas.getByRole("button", { name: "More document actions" });

    // Room for everything, past the preview's own column: nothing is moved.
    column.style.maxWidth = "none";
    column.style.width = "60rem";
    await waitFor(() => expect(canvas.getByRole("link", { name: "Help" })).toBeVisible());
    await expect(canvas.queryByRole("button", { name: "More document actions" })).toBeNull();

    column.style.width = "20rem";
    await waitFor(() => expect(getMore()).toBeVisible());
    await expect(canvas.queryByRole("link", { name: "Help" })).toBeNull();
    await expect(canvas.queryByRole("button", { name: "Duplicate" })).toBeNull();
    await expect(getMore().getBoundingClientRect().right).toBeLessThanOrEqual(toolbar.getBoundingClientRect().right);
    // The field stays, as high as its neighbours and with its whole value in view.
    await expect(title.getBoundingClientRect().height).toBeCloseTo(getMore().getBoundingClientRect().height, 1);
    await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);

    // The menu button is the last stop of the toolbar's arrow keys, which wrap around from the first.
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await userEvent.keyboard("{ArrowLeft}");
    await expect(getMore()).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const preview = await body.findByRole("menuitemcheckbox", { name: "Preview" });
    await expect(preview).not.toBeChecked();
    await waitFor(() => expect(preview.querySelector("svg")).toBeVisible());
    await expect(body.getByRole("menuitem", { name: "Help" })).toHaveAttribute("href", "#toolbar-help");
    await userEvent.click(preview);
    await waitFor(() => expect(getMore()).toHaveFocus());
    await userEvent.click(getMore());
    await expect(await body.findByRole("menuitemcheckbox", { name: "Preview" })).toBeChecked();
    duplicate.mockClear();
    await userEvent.click(body.getByRole("menuitem", { name: "Duplicate" }));
    await expect(duplicate).toHaveBeenCalledOnce();
    await waitFor(() => expect(body.queryByRole("menu")).toBeNull());

    // Narrower still, the buttons before the field move too, and a disabled one stays disabled.
    column.style.width = "15rem";
    await waitFor(() => expect(canvas.queryByRole("button", { name: "Redo" })).toBeNull());
    await userEvent.click(getMore());
    await expect(await body.findByRole("menuitem", { name: "Redo" })).toHaveAttribute("aria-disabled", "true");
    await expect(body.getByRole("menuitemcheckbox", { name: "Bold" })).toBeChecked();
    await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth);
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(getMore()).toHaveFocus());

    // The controls return with the room, and focus moves from the menu button to one of them instead of getting lost.
    column.style.width = "60rem";
    await waitFor(() => expect(canvas.getByRole("link", { name: "Help" })).toBeVisible());
    await expect(canvas.getByRole("button", { name: "Preview" })).toHaveAttribute("aria-pressed", "true");
    await expect(toolbar).toContainElement(canvasElement.ownerDocument.activeElement as HTMLElement);

    // Focus follows a control into the menu's button.
    canvas.getByRole("link", { name: "Help" }).focus();
    column.style.width = "20rem";
    await waitFor(() => expect(getMore()).toHaveFocus());
    column.style.width = "";
    column.style.maxWidth = "";
  },
};
const toolbarClasses = fn((_state: unknown) => "font-medium");
export const NativeStateCallbacks: Story = {
  render: (args) => (
    <Toolbar
      {...args}
      className={toolbarClasses}
      style={(state) => ({ opacity: state.orientation === "vertical" ? 0.9 : 1 })}
    >
      <ToolbarGroup className={toolbarClasses}>
        <ToolbarButton className={toolbarClasses} disabled style={(state) => ({ opacity: state.disabled ? 0.5 : 1 })}>
          Unavailable
        </ToolbarButton>
        <ToolbarButton className={toolbarClasses}>Enabled</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator className={toolbarClasses} />
      <ToolbarInput className={toolbarClasses} aria-label="Title" />
      <ToolbarLink className={toolbarClasses} href="#help">
        Help
      </ToolbarLink>
    </Toolbar>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await expect(toolbarClasses).toHaveBeenCalledWith(expect.objectContaining({ orientation: "horizontal" }));
    await expect(c.getByRole("button", { name: "Unavailable" })).toHaveStyle({ opacity: "0.5" });
    await userEvent.click(c.getByRole("button", { name: "Enabled" }));
    await userEvent.keyboard("{ArrowRight}");
    await expect(c.getByRole("textbox")).toHaveFocus();
  },
};
const disabledAction = fn();
export const DisabledState: Story = {
  render: (args) => (
    <Toolbar {...args}>
      <ToolbarButton disabled onClick={disabledAction}>
        Unavailable
      </ToolbarButton>
      <ToolbarButton>Enabled</ToolbarButton>
      <ToolbarInput aria-label="Locked title" defaultValue="Untitled" disabled />
      <Input aria-label="Input" className="w-32" defaultValue="Untitled" disabled />
    </Toolbar>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const disabled = c.getByRole("button", { name: "Unavailable" });
    const enabled = c.getByRole("button", { name: "Enabled" });
    await expect(getComputedStyle(disabled).color).not.toBe(getComputedStyle(enabled).color);
    await userEvent.click(disabled);
    await expect(disabledAction).not.toHaveBeenCalled();
    await userEvent.click(enabled);
    await userEvent.keyboard("{ArrowLeft}");
    await expect(disabled).toHaveFocus();
    // A disabled field looks as Input does when disabled, and stays readable.
    const getLook = (name: string): Record<string, string> => {
      const { borderStyle, borderColor, backgroundColor, color, opacity } = getComputedStyle(
        c.getByRole("textbox", { name }),
      );
      return { borderStyle, borderColor, backgroundColor, color, opacity };
    };
    await expect(getLook("Locked title")).toEqual(getLook("Input"));
    await userEvent.type(c.getByRole("textbox", { name: "Locked title" }), "x");
    await expect(c.getByRole("textbox", { name: "Locked title" })).toHaveValue("Untitled");
  },
};
/** A plain, vertical toolbar inside another surface, whose groups of chips wrap onto further lines. */
export const PlainWrapping: Story = {
  render: (args) => (
    <div className="w-48">
      <Toolbar {...args} aria-label="Tags" orientation="vertical" variant="plain">
        <ToolbarGroup aria-label="Vibe" wrap>
          {["Dark", "Bright", "Hypnotic", "Warm", "Deep"].map((name) => (
            <ToolbarButton key={name}>{name}</ToolbarButton>
          ))}
        </ToolbarGroup>
      </Toolbar>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toolbar = canvas.getByRole("toolbar", { name: "Tags" });
    await expect(getComputedStyle(toolbar).borderTopWidth).toBe("0px");
    const group = canvas.getByRole("group", { name: "Vibe" });
    await expect(getComputedStyle(group).flexWrap).toBe("wrap");
    const dark = canvas.getByRole("button", { name: "Dark" }).getBoundingClientRect();
    const bright = canvas.getByRole("button", { name: "Bright" }).getBoundingClientRect();
    // Chips share rows inside the vertical toolbar, starting at its leading edge.
    await expect(bright.top).toBe(dark.top);
    await expect(dark.left).toBe(group.getBoundingClientRect().left);
    const deep = canvas.getByRole("button", { name: "Deep" }).getBoundingClientRect();
    await expect(deep.top).toBeGreaterThan(dark.top);
    await expect(group.scrollWidth).toBeLessThanOrEqual(group.clientWidth);
  },
};
