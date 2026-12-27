import { ArrowUpIcon, PlusIcon, XIcon } from "lucide-react";
import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, fireEvent, waitFor, within } from "storybook/test";
import { useEffect, useRef, useState } from "react";
import { Button } from "../../Button";
import { Kanban, type KanbanItem } from "../../Kanban";
import { Text } from "../../Text";
import { chooseOption } from "../helpers";
import { ScrollableExample } from "../ScrollableExample";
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

// These examples demonstrate side-by-side columns even when the Docs frame is narrower than the board.
const wideBoardWidth = "max(1000px, 48rem)";
const wideBoard = {
  tags: ["wide"],
  decorators: [
    (Story) => (
      <ScrollableExample label="Wide board preview" hint="Scroll to see all three columns">
        <Story />
      </ScrollableExample>
    ),
  ],
} satisfies Story;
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
function ReadOnlyExample({ width, isDescribed = false }: { width?: number | string; isDescribed?: boolean }) {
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
    await expect(card.left - edges.left).toBe(1);
    await expect(edges.right - card.right).toBe(1);
  },
};
export const ReadOnlyWide: Story = {
  ...wideBoard,
  render: () => <ReadOnlyExample width={wideBoardWidth} />,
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
    const root = canvasElement.ownerDocument.documentElement;
    const previous = root.style.fontSize;
    try {
      root.style.fontSize = "200%";
      const next = c.getByRole("region", { name: "In progress" });
      expect(next.getBoundingClientRect().top).toBe(column.getBoundingClientRect().top);
    } finally {
      root.style.fontSize = previous;
    }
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
  ...wideBoard,
  render: () => (
    <div style={{ width: wideBoardWidth }}>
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
const manyItems: KanbanItem[] = [
  ...Array.from({ length: 12 }, (_, index) => ({ id: `t${index}`, title: `Task ${index + 1}`, columnId: "todo" })),
  { id: "r", title: "Review", columnId: "doing" },
];
/** A board in a fixed-height frame, as an app gives it the space under its heading. */
function FillExample({
  width,
  responsive = false,
  isEditable = false,
  items: initialItems = manyItems,
}: {
  width: number | string;
  responsive?: boolean;
  isEditable?: boolean;
  items?: KanbanItem[];
}) {
  const [items, setItems] = useState<KanbanItem[]>(initialItems);
  return (
    // The page around the board scrolls too and is positioned, as an app shell is, so content escaping the board would
    // make it scroll.
    <div
      style={{ width, height: 320, maxWidth: responsive ? "100%" : undefined }}
      className="relative flex flex-col overflow-y-auto"
      data-testid="page"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <Kanban
          label="Sprint board"
          columns={columns}
          items={items}
          fill
          onItemsChange={isEditable ? setItems : undefined}
          describeItem={(item) => `${item.title} since Nov 16, 10:42`}
        />
      </div>
    </div>
  );
}
/** Scrolls the board down and checks that the column's heading stayed at the board's top edge, covering the cards. */
async function expectStickyHeading(canvasElement: HTMLElement, column: string): Promise<void> {
  const c = within(canvasElement);
  const board = c.getByRole("region", { name: "Sprint board" });
  await expect(board.scrollHeight).toBeGreaterThan(board.clientHeight);
  const heading = within(c.getByRole("region", { name: column })).getByRole("heading", { name: column });
  board.scrollTop = board.scrollHeight;
  await waitFor(() => expect(board.scrollTop).toBeGreaterThan(200));
  const header = heading.closest("header")!;
  const top = board.getBoundingClientRect().top;
  await expect(Math.abs(header.getBoundingClientRect().top - top)).toBeLessThan(1);
  await expect(heading.getBoundingClientRect().bottom).toBeGreaterThan(top);
  // The heading paints an opaque fill, so the cards scrolling under it never show through its words.
  await expect(getComputedStyle(header).backgroundColor).not.toBe("rgba(0, 0, 0, 0)");
  // Everything in the board, its visually hidden card descriptions included, scrolls inside it: the page around it
  // never grows a scroll of its own.
  const page = c.getByTestId("page");
  await expect(page.scrollHeight).toBeLessThanOrEqual(page.clientHeight);
}
/**
 * Checks that side-by-side columns reach the board's end, scrolled to the bottom: every column, the short ones too,
 * keeps its heading at the board's top edge and its panel down to the end of the board's content.
 */
async function expectColumnsReachEnd(canvasElement: HTMLElement): Promise<void> {
  const c = within(canvasElement);
  for (const column of ["To do", "In progress", "Done"]) await expectStickyHeading(canvasElement, column);
  const board = c.getByRole("region", { name: "Sprint board" });
  const end = board.getBoundingClientRect().top + board.clientTop + board.clientHeight;
  for (const column of ["To do", "In progress", "Done"]) {
    await expect(Math.abs(c.getByRole("region", { name: column }).getBoundingClientRect().bottom - end)).toBeLessThan(
      1,
    );
  }
}
export const ReadOnlyFill: Story = {
  ...wideBoard,
  render: () => <FillExample width={wideBoardWidth} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const board = c.getByRole("region", { name: "Sprint board" });
    // The board stays inside its frame and scrolls there, instead of growing with its cards.
    await expect(board.getBoundingClientRect().height).toBeLessThanOrEqual(321);
    await expectColumnsReachEnd(canvasElement);
    await expect(within(c.getByRole("region", { name: "To do" })).getByLabelText("To do count")).toHaveTextContent(
      "12",
    );
  },
};
/** With fewer cards than the board holds, it does not scroll, and every column's panel still reaches its bottom. */
async function expectShortColumnsReachEnd(canvasElement: HTMLElement): Promise<void> {
  const c = within(canvasElement);
  const board = c.getByRole("region", { name: "Sprint board" });
  await expect(board.scrollHeight).toBeLessThanOrEqual(board.clientHeight);
  const end = board.getBoundingClientRect().top + board.clientTop + board.clientHeight;
  for (const column of ["To do", "In progress", "Done"]) {
    await expect(Math.abs(c.getByRole("region", { name: column }).getBoundingClientRect().bottom - end)).toBeLessThan(
      1,
    );
  }
}
export const ReadOnlyFillShort: Story = {
  ...wideBoard,
  render: () => <FillExample width={wideBoardWidth} items={readOnlyItems} />,
  play: async ({ canvasElement }) => expectShortColumnsReachEnd(canvasElement),
};
export const FillShort: Story = {
  render: () => <FillExample width={1000} items={readOnlyItems} isEditable responsive />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const board = c.getByRole("region", { name: "Sprint board" });
    const page = c.getByTestId("page");
    try {
      // The two relative move actions stay together when the column selector needs a full line.
      for (const width of ["224px", "272px", "342px"]) {
        page.style.width = width;
        const up = c.getByRole("button", { name: "Move Review up" }).getBoundingClientRect();
        const down = c.getByRole("button", { name: "Move Review down" }).getBoundingClientRect();
        await expect(up.top).toBeCloseTo(down.top, 0);
        await expect(down.right).toBeLessThanOrEqual(board.getBoundingClientRect().right);
      }
      await expect(board.scrollHeight).toBeGreaterThan(board.clientHeight);
      const last = c.getByRole("combobox", { name: "Move Review to" });
      await userEvent.tab({ shift: true });
      await expect(last).toHaveFocus();
      const previous = c.getByRole("heading", { name: "To do" });
      await waitFor(() => {
        const bounds = board.getBoundingClientRect();
        const control = last.getBoundingClientRect();
        expect(control.left).toBeGreaterThanOrEqual(bounds.left);
        expect(control.right).toBeLessThanOrEqual(bounds.right);
        expect(control.bottom).toBeLessThanOrEqual(bounds.bottom);
        expect(previous.getBoundingClientRect().bottom).toBeLessThanOrEqual(bounds.top);
      });
      await userEvent.tab({ shift: true });
      await expect(c.getByRole("button", { name: "Move Build up" })).toHaveFocus();
      await waitFor(() =>
        expect(c.getByRole("heading", { name: "Build" }).getBoundingClientRect().top).toBeGreaterThanOrEqual(
          board.getBoundingClientRect().top,
        ),
      );
      await expect(page.scrollTop).toBe(0);
    } finally {
      page.style.width = "1000px";
    }
  },
};
export const ReadOnlyFillNarrow: Story = {
  render: () => <FillExample width={320} />,
  play: async ({ canvasElement }) => {
    await expectStickyHeading(canvasElement, "To do");
    // Stacked, a column still ends after its last card: the board does not stretch its columns apart.
    const c = within(canvasElement);
    const todo = c.getByRole("region", { name: "To do" }).getBoundingClientRect();
    const doing = c.getByRole("region", { name: "In progress" }).getBoundingClientRect();
    await expect(doing.top - todo.bottom).toBeLessThan(25);
  },
};
export const Fill: Story = {
  ...wideBoard,
  render: () => <FillExample width={wideBoardWidth} isEditable />,
  play: async ({ canvasElement }) => expectColumnsReachEnd(canvasElement),
};
const longTitle =
  "Rewrite the onboarding emails so the first three messages explain the decision queue, the board and how to hand work back";
const tooltipItems: KanbanItem[] = [
  { id: "long", title: longTitle, columnId: "todo" },
  { id: "short", title: "Tidy the logs", columnId: "todo" },
];
function TooltipExample() {
  const [opened, setOpened] = useState("nothing");
  return (
    <div style={{ width: 320 }}>
      <Kanban
        label="Sprint board"
        columns={columns}
        items={tooltipItems}
        emptyLabel="No cards"
        itemTooltip={(item) => item.title}
        renderItem={(item) => (
          <a
            href={`#${item.id}`}
            tabIndex={-1}
            onClick={(event) => {
              event.preventDefault();
              setOpened(item.title);
            }}
          >
            <Text render={<span />} size="sm" lines={2}>
              {item.title}
            </Text>
          </a>
        )}
      />
      <p>Opened: {opened}</p>
    </div>
  );
}
const tooltip = () => document.querySelector<HTMLElement>('[data-slot="tooltip-content"]');
/** A touch held on an element for `duration` milliseconds, then lifted, as a finger presses and releases. */
async function touch(card: HTMLElement, duration: number, move = 0): Promise<void> {
  // The finger lands on the card's link, which covers the card, as it does in a browser.
  const element = card.querySelector<HTMLElement>("a") ?? card;
  const box = element.getBoundingClientRect();
  const at = { clientX: box.left + 10, clientY: box.top + 10, pointerType: "touch", bubbles: true, isPrimary: true };
  fireEvent.pointerDown(element, at);
  if (move) fireEvent.pointerMove(element, { ...at, clientX: at.clientX + move });
  await new Promise((resolve) => setTimeout(resolve, duration));
  fireEvent.pointerUp(element, at);
  fireEvent.click(element);
}
export const ItemTooltip: Story = {
  render: () => <TooltipExample />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const long = c.getByRole("group", { name: longTitle });
    const short = c.getByRole("group", { name: "Tidy the logs" });
    // Keyboard focus on a card that cuts its text shows the whole text.
    await userEvent.tab();
    await expect(long).toHaveFocus();
    await waitFor(() => expect(tooltip()).toHaveTextContent(longTitle));
    // A card whose text fits offers no tooltip.
    await userEvent.keyboard("{ArrowDown}");
    await expect(short).toHaveFocus();
    await waitFor(() => expect(tooltip()).toBeNull());
    short.blur();

    // A touch long-press shows it too, and the click that ends the press does not open the card.
    await touch(long, 650);
    await waitFor(() => expect(tooltip()).toHaveTextContent(longTitle));
    await expect(c.getByText("Opened: nothing")).toBeVisible();
    // A quick tap still opens the card.
    await touch(long, 0);
    await expect(c.getByText(`Opened: ${longTitle}`)).toBeVisible();
  },
};
export const ItemTooltipTouchMoves: Story = {
  render: () => <TooltipExample />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    // A touch that moves is a scroll, and a long-press on text that fits offers nothing: both still open the card.
    await touch(c.getByRole("group", { name: longTitle }), 650, 30);
    await expect(tooltip()).toBeNull();
    await expect(c.getByText(`Opened: ${longTitle}`)).toBeVisible();
    await touch(c.getByRole("group", { name: "Tidy the logs" }), 650);
    await expect(tooltip()).toBeNull();
    await expect(c.getByText("Opened: Tidy the logs")).toBeVisible();
  },
};
// A board whose cards move by dragging and by keys (`moveControls={false}`): Done takes only reviewed work, and In
// progress keeps its own order, so both refuse some moves with a reason.
function MovableExample({ width, disabled = false }: { width?: number | string; disabled?: boolean }) {
  const [items, setItems] = useState<KanbanItem[]>([
    { id: "a", title: "Design", columnId: "todo" },
    { id: "b", title: "Build", columnId: "todo" },
    { id: "c", title: "Review", columnId: "doing" },
    { id: "d", title: "Ship", columnId: "doing" },
  ]);
  const [moves, setMoves] = useState<string[]>([]);
  const [refused, setRefused] = useState("");
  return (
    <div style={{ width }} className="grid min-w-0 gap-3">
      <Kanban
        label="Sprint board"
        columns={columns}
        items={items}
        moveControls={false}
        disabled={disabled}
        onItemsChange={(next, move) => {
          setItems(next);
          const destination = columns.find((column) => column.id === move.columnId)!.label;
          const before = next.find((item) => item.id === move.beforeId);
          const position = before ? `before ${before.title} in` : "to the end of";
          setMoves((current) => [...current, `${move.item.title} moved ${position} ${destination}.`]);
        }}
        getMoveRefusal={(item, target) => {
          if (target.columnId === "done" && item.id !== "c") return "Only reviewed work goes to Done";
          if (target.columnId === "doing" && item.columnId === "doing") return "In progress keeps its own order";
          return undefined;
        }}
        onMoveRefused={(item, reason) => setRefused(`${item.title}: ${reason}`)}
        renderItem={(item) => <h3 className="font-medium">{item.title}</h3>}
      />
      {moves.length > 0 && (
        <output aria-label="Moves" className="min-w-0 wrap-anywhere text-sm text-muted-foreground">
          {moves.join(" ")}
        </output>
      )}
      <output aria-label="Refused" className="min-w-0 wrap-anywhere text-sm empty:sr-only">
        {refused}
      </output>
    </div>
  );
}
const getColumnTitles = (canvas: ReturnType<typeof within>, name: string): string[] =>
  within(canvas.getByRole("region", { name }))
    .queryAllByRole("group")
    .map((card) => card.getAttribute("aria-label") ?? "");
export const Movable: Story = {
  render: () => <MovableExample width={1000} />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    // No inline move controls: the read-only board's layout, with cards that drag.
    await expect(c.queryByRole("combobox")).toBeNull();
    await expect(c.queryByRole("button")).toBeNull();
    const build = c.getByRole("group", { name: "Build" });
    await expect(build).toHaveAttribute("draggable", "true");
    await expect(build).toHaveAttribute("aria-keyshortcuts", expect.stringContaining("Alt+ArrowUp"));
    // The consumer speaks moves, so the drag provider's own status is left out.
    await expect(within(document.body).queryByRole("status", { name: "Drag status" })).toBeNull();
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    await expect(build).toHaveFocus();
    // Alt+Up reorders within the column, and focus stays on the moved card.
    await userEvent.keyboard("{Alt>}{ArrowUp}{/Alt}");
    await expect(getColumnTitles(c, "To do")).toEqual(["Build", "Design"]);
    await expect(c.getByRole("group", { name: "Build" })).toHaveFocus();
    await expect(c.getByRole("status", { name: "Moves" })).toHaveTextContent("Build moved before Design in To do.");
    // Alt+Up on the first card moves nowhere.
    await userEvent.keyboard("{Alt>}{ArrowUp}{/Alt}");
    await expect(getColumnTitles(c, "To do")).toEqual(["Build", "Design"]);
    await userEvent.keyboard("{Alt>}{ArrowDown}{/Alt}");
    await expect(getColumnTitles(c, "To do")).toEqual(["Design", "Build"]);
    // Mod+Shift+Right moves to the next column's end, and the card keeps focus there.
    await userEvent.keyboard("{Control>}{Shift>}{ArrowRight}{/Shift}{/Control}");
    await expect(getColumnTitles(c, "In progress")).toEqual(["Review", "Ship", "Build"]);
    await expect(c.getByRole("group", { name: "Build" })).toHaveFocus();
    await expect(c.getByLabelText("In progress count")).toHaveTextContent("3");
    await expect(c.getByRole("status", { name: "Moves" })).toHaveTextContent("Build moved to the end of In progress.");
    // A refused move stays put and says why under the column's heading, and tells the consumer once.
    await userEvent.keyboard("{Meta>}{Shift>}{ArrowRight}{/Shift}{/Meta}");
    const done = c.getByRole("region", { name: "Done" });
    await expect(within(done).getByText("Only reviewed work goes to Done")).toBeVisible();
    await expect(getColumnTitles(c, "Done")).toEqual([]);
    await expect(c.getByRole("status", { name: "Refused" })).toHaveTextContent(
      "Build: Only reviewed work goes to Done",
    );
    await expect(c.getByRole("group", { name: "Build" })).toHaveFocus();
    // The next key clears it.
    await userEvent.keyboard("{ArrowUp}");
    await expect(within(done).queryByText("Only reviewed work goes to Done")).toBeNull();
    await expect(c.getByRole("group", { name: "Ship" })).toHaveFocus();
    await userEvent.keyboard("{Alt>}{ArrowUp}{/Alt}");
    await expect(
      within(c.getByRole("region", { name: "In progress" })).getByText("In progress keeps its own order"),
    ).toBeVisible();
    await expect(getColumnTitles(c, "In progress")).toEqual(["Review", "Ship", "Build"]);
    // A move clears it; Mod+Shift+Left past the first column moves nowhere.
    await userEvent.keyboard("{Control>}{Shift>}{ArrowLeft}{/Shift}{/Control}");
    await expect(getColumnTitles(c, "To do")).toEqual(["Design", "Ship"]);
    await userEvent.keyboard("{Control>}{Shift>}{ArrowLeft}{/Shift}{/Control}");
    await expect(getColumnTitles(c, "To do")).toEqual(["Design", "Ship"]);
    await expect(c.getByRole("group", { name: "Ship" })).toHaveFocus();
  },
};
function MovableRefusalExample() {
  const board = useRef<HTMLDivElement>(null);
  return (
    <div ref={board}>
      <MovableExample />
      <Button
        className="mt-3"
        variant="outline"
        onClick={() => board.current?.querySelector<HTMLElement>('[data-kanban-card][tabindex="0"]')?.focus()}
      >
        <ArrowUpIcon />
        Return to board
      </Button>
    </div>
  );
}
export const MovableRefusalClearsOnLeave: Story = {
  render: () => <MovableRefusalExample />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await userEvent.tab();
    await userEvent.keyboard("{Control>}{Shift>}{ArrowRight}{/Shift}{/Control}");
    await userEvent.keyboard("{Control>}{Shift>}{ArrowRight}{/Shift}{/Control}");
    await expect(c.getByText("Only reviewed work goes to Done")).toBeVisible();
    await userEvent.tab();
    await expect(c.getByRole("button", { name: "Return to board" })).toHaveFocus();
    await expect(c.queryByText("Only reviewed work goes to Done")).toBeNull();
    await userEvent.keyboard("{Enter}");
    await expect(c.getByRole("group", { name: "Design" })).toHaveFocus();
  },
};
export const MovableDisabled: Story = {
  render: () => <MovableExample width={1000} disabled />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const design = c.getByRole("group", { name: "Design" });
    await expect(design).toHaveAttribute("draggable", "false");
    await expect(design).not.toHaveAttribute("aria-keyshortcuts");
    await userEvent.tab();
    await userEvent.keyboard("{Control>}{Shift>}{ArrowRight}{/Shift}{/Control}");
    await expect(getColumnTitles(c, "To do")).toEqual(["Design", "Build"]);
    await expect(c.queryByRole("status", { name: "Moves" })).not.toBeInTheDocument();
  },
};
export const MovableNarrow: Story = {
  render: () => <MovableExample width={320} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    const board = c.getByRole("region", { name: "Sprint board" });
    await expect(board.scrollWidth).toBeLessThanOrEqual(board.clientWidth);
    const first = c.getByRole("region", { name: "To do" }).getBoundingClientRect();
    const second = c.getByRole("region", { name: "In progress" }).getBoundingClientRect();
    await expect(second.top).toBeGreaterThanOrEqual(first.bottom);
  },
};
export const MovableWide: Story = {
  ...wideBoard,
  render: () => <MovableExample width={wideBoardWidth} />,
  play: async ({ canvasElement }) => {
    const c = within(canvasElement);
    // Every column reaches the row's end, so a short column takes a drop below its last card.
    const todo = c.getByRole("region", { name: "To do" }).getBoundingClientRect();
    const done = c.getByRole("region", { name: "Done" }).getBoundingClientRect();
    await expect(done.bottom).toBe(todo.bottom);
  },
};
// New data that moves the focused card, as a refresh from elsewhere would: "x" anywhere moves Design to In progress.
function ArrivalExample() {
  const [items, setItems] = useState<KanbanItem[]>([
    { id: "a", title: "Design", columnId: "todo" },
    { id: "b", title: "Build", columnId: "todo" },
    { id: "c", title: "Review", columnId: "doing" },
  ]);
  useEffect(() => {
    const arrive = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "x") return;
      setItems((current) => [
        ...current.filter((item) => item.id !== "a"),
        { id: "a", title: "Design", columnId: "doing" },
      ]);
    };
    window.addEventListener("keydown", arrive);
    return () => window.removeEventListener("keydown", arrive);
  }, []);
  return (
    <div className="w-[1000px] max-w-full min-w-0">
      <Kanban label="Sprint board" columns={columns} items={items} />
    </div>
  );
}
export const ReadOnlyArrival: Story = {
  render: () => <ArrivalExample />,
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    await userEvent.tab();
    await expect(c.getByRole("group", { name: "Design" })).toHaveFocus();
    await userEvent.keyboard("x");
    await expect(
      within(c.getByRole("region", { name: "In progress" })).getByRole("group", { name: "Design" }),
    ).toBeVisible();
    // The card that had focus keeps it in its new place, instead of focus falling to the page.
    await waitFor(() => expect(c.getByRole("group", { name: "Design" })).toHaveFocus());
  },
};
// A board that adds a card the way a person's "New task" would: the new card flashes once and takes focus, found by its
// `data-kanban-card`. The classic board, with its inline move controls, flashes the same way.
function FlashExample({ moveControls }: { moveControls?: boolean }) {
  const [items, setItems] = useState<KanbanItem[]>(readOnlyItems);
  const [flashed, setFlashed] = useState<string[]>([]);
  const board = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const id = flashed.at(-1);
    if (id) board.current?.querySelector<HTMLElement>(`[data-kanban-card="${CSS.escape(id)}"]`)?.focus();
  }, [flashed]);
  return (
    <div ref={board} style={{ width: 1000 }} className="grid grid-cols-1 gap-4">
      <div className="flex flex-wrap gap-2">
        <Button
          onClick={() => {
            const id = `new-${items.length}`;
            setItems((current) => [...current, { id, title: `Card ${current.length + 1}`, columnId: "todo" }]);
            setFlashed([id]);
          }}
        >
          <PlusIcon data-icon="inline-start" />
          Add a card
        </Button>
        <Button variant="outline" onClick={() => setFlashed([])}>
          <XIcon data-icon="inline-start" />
          Clear highlights
        </Button>
      </div>
      <Kanban
        label="Sprint board"
        columns={columns}
        items={items}
        flashItemIds={flashed}
        {...(moveControls === undefined ? {} : { onItemsChange: setItems, moveControls })}
      />
    </div>
  );
}
async function expectFlashOnce(canvasElement: HTMLElement, userEvent: { click: (element: Element) => Promise<void> }) {
  const c = within(canvasElement);
  await expect(canvasElement.querySelector("[data-flash]")).toBeNull();
  await userEvent.click(c.getByRole("button", { name: "Add a card" }));
  const added = c.getByRole("group", { name: "Card 4" });
  await expect(added).toHaveAttribute("data-flash", "");
  await expect(added).toHaveAttribute("data-kanban-card", "new-3");
  // One highlight, a fade from the primary tint, played once.
  const style = getComputedStyle(added);
  await expect(style.animationName).toBe("kanban-flash");
  await expect(style.animationIterationCount).toBe("1");
  await expect(c.getByRole("group", { name: "Design" })).not.toHaveAttribute("data-flash");
  await userEvent.click(c.getByRole("button", { name: "Clear highlights" }));
  await expect(added).not.toHaveAttribute("data-flash");
  await expect(getComputedStyle(added).animationName).toBe("none");
}
export const Flash: Story = {
  render: () => <FlashExample />,
  play: async ({ canvasElement, userEvent }) => {
    await expectFlashOnce(canvasElement, userEvent);
    // The added card took focus through its `data-kanban-card`, and with it the board's one Tab stop.
    const added = within(canvasElement).getByRole("group", { name: "Card 4" });
    await userEvent.click(within(canvasElement).getByRole("button", { name: "Add a card" }));
    await waitFor(() => expect(within(canvasElement).getByRole("group", { name: "Card 5" })).toHaveFocus());
    await expect(within(canvasElement).getByRole("group", { name: "Card 5" })).toHaveAttribute("tabindex", "0");
    await expect(added).toHaveAttribute("tabindex", "-1");
  },
};
export const FlashMovable: Story = {
  render: () => <FlashExample moveControls={false} />,
  play: async ({ canvasElement, userEvent }) => expectFlashOnce(canvasElement, userEvent),
};
export const FlashMoveControls: Story = {
  render: () => <FlashExample moveControls />,
  play: async ({ canvasElement, userEvent }) => expectFlashOnce(canvasElement, userEvent),
};
