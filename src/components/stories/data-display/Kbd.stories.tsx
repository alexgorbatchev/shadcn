import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";
import { Kbd, KbdGroup } from "../../Kbd";
import { Button } from "../../Button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "../../DropdownMenu";
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "../../Tooltip";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../../InputGroup";

const meta: Meta<typeof Kbd> = {
  title: "@alexgorbatchev/shadcn/components/data-display/Kbd",
  component: Kbd,
  tags: ["autodocs", "test"],
  args: { children: "Esc" },
};
export default meta;
type Story = StoryObj<typeof Kbd>;
export const Single: Story = {
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("Esc").tagName).toBe("KBD");
  },
};
export const Shortcut: Story = {
  render: () => (
    <KbdGroup aria-label="Command K">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByLabelText("Command K")).toHaveTextContent("⌘K");
  },
};

const onAccept = fn();
export const InButton: Story = {
  render: () => (
    <Button variant="outline" onClick={onAccept}>
      Accept <Kbd data-icon="inline-end">⏎</Kbd>
    </Button>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "Accept ⏎" });
    await expect(canvas.getByText("⏎").tagName).toBe("KBD");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onAccept).toHaveBeenCalledOnce();
  },
};
/** A disabled button drops its fill, so a hint inside it drops the colours it wears on the fill. */
export const InDisabledButton: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {(["default", "success", "warning", "outline"] as const).map((variant) => (
        <Button key={variant} variant={variant} disabled>
          Accept <Kbd>⏎</Kbd>
        </Button>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const hints = within(canvasElement).getAllByText("⏎");
    await expect(hints).toHaveLength(4);
    const [filled, , , outline] = hints.map((hint) => getComputedStyle(hint));
    await expect(filled.color).toBe(outline.color);
    await expect(filled.backgroundColor).toBe(outline.backgroundColor);
  },
};
/** Every ordinary menu item has the default variant without a filled button's colours, so a hint keeps its own. */
export const InMenuItem: Story = {
  render: () => (
    <>
      <Kbd>R</Kbd>
      <Button>
        Primary <Kbd>P</Kbd>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" />}>Track actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem>
            Edit
            <DropdownMenuShortcut>
              <Kbd>E</Kbd>
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const reference = getComputedStyle(canvas.getByText("R"));
    await userEvent.click(canvas.getByRole("button", { name: "Track actions" }));
    const hint = getComputedStyle(await body.findByText("E"));
    await expect(hint.color).toBe(reference.color);
    await expect(hint.backgroundColor).toBe(reference.backgroundColor);
    await expect(hint.borderTopColor).toBe(reference.borderTopColor);
    // A hint inside a filled button takes the button's foreground.
    const filled = canvas.getByText("P");
    await expect(getComputedStyle(filled).color).toBe(getComputedStyle(filled.parentElement!).color);
  },
};
export const InMenuItemDark: Story = { ...InMenuItem, globals: { theme: "dark" }, play: InMenuItem.play };
export const InTooltip: Story = {
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={<Button variant="outline" />} aria-label="Save changes">
          Save
        </TooltipTrigger>
        <TooltipContent>
          Save changes <Kbd>S</Kbd>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await waitFor(() => expect(canvas.getByRole("button", { name: "Save changes" })).toHaveAttribute("type", "button"));
    await userEvent.tab();
    const key = await body.findByText("S");
    await waitFor(() => expect(key).toBeVisible());
    await expect(key.tagName).toBe("KBD");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(body.queryByText("S")).not.toBeInTheDocument());
    await expect(canvas.getByRole("button", { name: "Save changes" })).toHaveFocus();
  },
};
export const InInputGroup: Story = {
  render: () => (
    <InputGroup>
      <InputGroupInput aria-label="Search" />
      <InputGroupAddon align="inline-end" aria-label="Search shortcut">
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </InputGroupAddon>
    </InputGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = await canvas.findByRole("textbox", { name: "Search" });
    await userEvent.click(canvas.getByLabelText("Search shortcut"));
    await expect(input).toHaveFocus();
    await userEvent.type(input, "settings");
    await expect(input).toHaveValue("settings");
    await expect(canvas.getByText("K").getBoundingClientRect().right).toBeLessThanOrEqual(
      canvas.getByLabelText("Search shortcut").getBoundingClientRect().right,
    );
  },
};
export const RightToLeft: Story = {
  render: () => (
    <KbdGroup dir="rtl" aria-label="Command K">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </KbdGroup>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("K").getBoundingClientRect().right).toBeLessThan(
      canvas.getByText("⌘").getBoundingClientRect().left,
    );
    await expect(canvas.getByText("K").tagName).toBe("KBD");
  },
};
