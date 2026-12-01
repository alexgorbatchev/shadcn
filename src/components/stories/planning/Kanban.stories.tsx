import type { Meta, ReactRenderer } from "@storybook/react-vite";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, within } from "storybook/test";
import { useState } from "react";
import { Kanban, type KanbanItem } from "../../Kanban";
import { chooseOption } from "../helpers";
const columns = [
  { id: "todo", label: "To do" },
  { id: "doing", label: "In progress" },
  { id: "done", label: "Done" },
];
function Example({
  disabled = false,
  restricted = false,
  isDescribed = false,
}: {
  disabled?: boolean;
  restricted?: boolean;
  isDescribed?: boolean;
}) {
  const [items, setItems] = useState<KanbanItem[]>([
    { id: "a", title: "Design", columnId: "todo" },
    { id: "b", title: "Build", columnId: "todo" },
    { id: "c", title: "Review", columnId: "doing" },
  ]);
  return (
    <Kanban
      label="Sprint board"
      columns={columns}
      items={items}
      onItemsChange={setItems}
      disabled={disabled}
      canMove={restricted ? (_, column) => column !== "done" : undefined}
      describeItem={isDescribed ? (item) => (item.id === "c" ? null : `${item.title} is in the sprint`) : undefined}
    />
  );
}
type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/planning/Kanban",
  tags: ["autodocs", "test"],
  render: () => <Example />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const todo = within(c.getByRole("region", { name: "To do" }));
    await userEvent.click(c.getByRole("button", { name: "Move Build up" }));
    await expect(todo.getAllByRole("listitem")[0]).toHaveTextContent("Build");
    await userEvent.click(c.getByRole("button", { name: "Move Build down" }));
    await expect(todo.getAllByRole("listitem")[0]).toHaveTextContent("Design");
    await chooseOption(c.getByRole("combobox", { name: "Move Design to" }), "In progress");
    await expect(
      within(c.getByRole("region", { name: "In progress" })).getByRole("group", { name: "Design" }),
    ).toBeVisible();
    await expect(c.getByLabelText("To do count")).toHaveTextContent("1");
  },
};
export const Disabled: Story = {
  render: () => <Example disabled />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("combobox", { name: "Move Design to" })).toBeDisabled();
    await expect(c.getByRole("group", { name: "Design" })).toHaveAttribute("draggable", "false");
  },
};
export const Described: Story = {
  render: () => <Example isDescribed />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("group", { name: "Build" })).toHaveAccessibleDescription("Build is in the sprint");
    await expect(c.getByRole("group", { name: "Review" })).not.toHaveAttribute("aria-describedby");
    // Editable cards are controls too: their outline keeps 3:1 against the column's fill.
    const column = c.getByRole("region", { name: "To do" });
    await expect(getCardBoundaryContrast(c.getByRole("group", { name: "Build" }), column)).toBeGreaterThanOrEqual(3);
  },
};
export const Restricted: Story = {
  render: () => <Example restricted />,
  play: async ({ canvasElement, userEvent }) => {
    await userEvent.click(within(canvasElement).getByRole("combobox", { name: "Move Design to" }));
    const body = within(canvasElement.ownerDocument.body);
    await expect(await body.findByRole("option", { name: "Done" })).toHaveAttribute("aria-disabled", "true");
  },
};
const readOnlyItems: KanbanItem[] = [
  { id: "a", title: "Design", columnId: "todo" },
  { id: "b", title: "Build", columnId: "todo" },
  { id: "c", title: "Review", columnId: "doing" },
];
/** Resolves a CSS colour, painted over `under`, to its sRGB channels through a canvas. */
function paint(color: string, under: string): [number, number, number] {
  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  context.fillStyle = under;
  context.fillRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r!, g!, b!];
}
function luminance([r, g, b]: [number, number, number]): number {
  const linear = (channel: number) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}
/** The WCAG contrast ratio between a card's outline and the fill of the column around it. */
function getCardBoundaryContrast(card: HTMLElement, column: HTMLElement): number {
  const page = getComputedStyle(card.ownerDocument.body).backgroundColor;
  const fill = paint(getComputedStyle(column).backgroundColor, page);
  const fillColor = `rgb(${fill.join(" ")})`;
  const outline = luminance(paint(getComputedStyle(card).borderTopColor, fillColor));
  const around = luminance(fill);
  return (Math.max(outline, around) + 0.05) / (Math.min(outline, around) + 0.05);
}
function ReadOnlyExample({ width, isDescribed = false }: { width?: number; isDescribed?: boolean }) {
  const [opened, setOpened] = useState("nothing");
  return (
    <div style={width ? { width } : undefined}>
      <Kanban
        label="Sprint board"
        columns={columns}
        items={readOnlyItems}
        emptyLabel="No cards"
        describeItem={
          isDescribed ? (item) => (item.id === "c" ? undefined : `${item.title} since Nov 16, 10:42`) : undefined
        }
        renderItem={(item) => (
          <a
            href={`#${item.id}`}
            tabIndex={-1}
            onClick={(event) => {
              event.preventDefault();
              setOpened(item.title);
            }}
          >
            {item.title}
          </a>
        )}
      />
      <p>Opened: {opened}</p>
    </div>
  );
}
export const ReadOnly: Story = {
  render: () => <ReadOnlyExample />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await expect(c.queryByRole("combobox")).toBeNull();
    await expect(c.queryByRole("button")).toBeNull();
    const design = c.getByRole("group", { name: "Design" });
    await expect(design).not.toHaveAttribute("draggable");
    await expect(c.getByRole("group", { name: "Build" })).toHaveAttribute("tabindex", "-1");
    await expect(within(c.getByRole("region", { name: "Done" })).getByText("No cards")).toBeVisible();
    await userEvent.tab();
    await expect(design).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    await expect(c.getByRole("group", { name: "Build" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(c.getByRole("group", { name: "Review" })).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(c.getByRole("group", { name: "Review" })).toHaveFocus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(design).toHaveFocus();
    await userEvent.keyboard("{End}");
    await expect(c.getByRole("group", { name: "Build" })).toHaveFocus();
    await userEvent.keyboard("{Home}");
    await expect(design).toHaveFocus();
    await userEvent.keyboard("{ArrowUp}");
    await expect(design).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.keyboard("{Shift>}{ArrowLeft}{/Shift}");
    await expect(c.getByRole("group", { name: "Review" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(c.getByText("Opened: Review")).toBeVisible();
    await expect(c.getByRole("group", { name: "Review" })).toHaveAttribute("tabindex", "0");
    await expect(design).toHaveAttribute("tabindex", "-1");
  },
};
export const ReadOnlyNarrow: Story = {
  render: () => <ReadOnlyExample width={320} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const first = c.getByRole("region", { name: "To do" }).getBoundingClientRect();
    const second = c.getByRole("region", { name: "In progress" }).getBoundingClientRect();
    await expect(second.top).toBeGreaterThanOrEqual(first.bottom);
    await expect(second.left).toBe(first.left);
    const board = c.getByRole("region", { name: "Sprint board" });
    await expect(board.scrollWidth).toBeLessThanOrEqual(board.clientWidth);
    // Stacked, a column is its heading over its cards: no panel insets the cards from the board's edges.
    const card = c.getByRole("group", { name: "Design" }).getBoundingClientRect();
    const edges = board.getBoundingClientRect();
    await expect(card.left).toBe(edges.left);
    await expect(card.right).toBe(edges.right);
  },
};
export const ReadOnlyWide: Story = {
  render: () => <ReadOnlyExample width={1000} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const todo = c.getByRole("region", { name: "To do" }).getBoundingClientRect();
    const doing = c.getByRole("region", { name: "In progress" }).getBoundingClientRect();
    const done = c.getByRole("region", { name: "Done" }).getBoundingClientRect();
    await expect(doing.top).toBe(todo.top);
    // Each column ends after its last card instead of stretching to the tallest column.
    await expect(doing.bottom).toBeLessThan(todo.bottom);
    const card = c.getByRole("group", { name: "Review" }).getBoundingClientRect();
    await expect(doing.bottom - card.bottom).toBeLessThan(16);
    await expect(done.bottom).toBeLessThan(todo.bottom);
    // A card is a control: its outline keeps 3:1 against the column's fill, so it reads as a target.
    const column = c.getByRole("region", { name: "To do" });
    await expect(getCardBoundaryContrast(c.getByRole("group", { name: "Design" }), column)).toBeGreaterThanOrEqual(3);
  },
};
export const ReadOnlyDescribed: Story = {
  render: () => <ReadOnlyExample isDescribed />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const design = c.getByRole("group", { name: "Design" });
    await expect(design).toHaveAccessibleDescription("Design since Nov 16, 10:42");
    // The description is not part of the card's own content, so it is not read twice.
    await expect(design).not.toHaveTextContent("since");
    await expect(c.getByRole("group", { name: "Review" })).not.toHaveAttribute("aria-describedby");
  },
};
export const Wide: Story = {
  render: () => (
    <div style={{ width: 1000 }}>
      <Example />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const first = c.getByRole("region", { name: "To do" }).getBoundingClientRect();
    const last = c.getByRole("region", { name: "Done" }).getBoundingClientRect();
    await expect(last.top).toBe(first.top);
    await expect(first.width).toBeGreaterThan(18 * 16);
    const board = c.getByRole("region", { name: "Sprint board" });
    await expect(board.scrollWidth).toBeLessThanOrEqual(board.clientWidth);
  },
};
