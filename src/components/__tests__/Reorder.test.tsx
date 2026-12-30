import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { commands, page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { useState, type ReactElement } from "react";
import { renderToString } from "react-dom/server";
import type { IReorderListEntry, IReorderMove } from "../../drag-drop/types";
import { Reorder } from "../Reorder";
import { ReorderHandle } from "../ReorderHandle";
import { ReorderItem } from "../ReorderItem";
import { ReorderList } from "../ReorderList";
import { Timeline } from "../assistant-ui/elements/Timeline";
import "../../../.storybook/preview.css";

const FRIDAY: IReorderListEntry = {
  id: "friday",
  label: "Friday",
  items: [
    { id: "cafe", label: "Cafe" },
    { id: "museum", label: "Museum" },
    { id: "park", label: "Park" },
  ],
};
const IDEAS: IReorderListEntry = { id: "ideas", label: "Ideas", items: [] };

interface IExampleProps {
  disabled?: boolean;
  /** Makes the lists scroll inside this many pixels. */
  height?: number;
}

function Example({ disabled, height }: IExampleProps): ReactElement {
  const [lists, setLists] = useState<readonly IReorderListEntry[]>([FRIDAY, IDEAS]);
  const [moves, setMoves] = useState<IReorderMove[]>([]);
  const onMove = (move: IReorderMove): void => {
    setMoves((current) => [...current, move]);
    setLists((current) => {
      const moved = current.flatMap((list) => list.items).find((item) => item.id === move.itemId)!;
      return current.map((list) => {
        const items = list.items.filter((item) => item.id !== move.itemId);
        return { ...list, items: list.id === move.listId ? items.toSpliced(move.position, 0, moved) : items };
      });
    });
  };
  const [friday, ideas] = lists;
  return (
    <div style={{ height, overflowY: "auto", padding: 16 }} data-testid="scroller">
      <Reorder lists={lists} onMove={onMove} disabled={disabled}>
        <ReorderList listId="friday">
          <h2>Friday</h2>
          <Timeline
            aria-label="Friday"
            events={[
              { id: "start", title: "Start" },
              ...friday!.items.map((item) => ({
                id: item.id,
                title: item.label,
                detail: "Something to read",
                actions: <button type="button">Menu {item.label}</button>,
              })),
            ]}
          />
        </ReorderList>
        <ReorderList listId="ideas" style={{ marginTop: 24, minHeight: 60 }} data-testid="ideas">
          {ideas!.items.map((item) => (
            <ReorderItem key={item.id} itemId={item.id}>
              {item.label} <ReorderHandle itemId={item.id} />
            </ReorderItem>
          ))}
        </ReorderList>
      </Reorder>
      <output aria-label="Moves">{JSON.stringify(moves)}</output>
      <button type="button" onClick={() => setLists([FRIDAY, IDEAS])}>
        Undo
      </button>
    </div>
  );
}

const handle = (name: string) => page.getByRole("button", { name: `Reorder ${name}` });
const order = (): (string | undefined)[] =>
  [...document.querySelectorAll<HTMLElement>("[data-reorder-item]")].map((item) => item.dataset.reorderItem);
const center = (element: Element): { x: number; y: number } => {
  const bounds = element.getBoundingClientRect();
  return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
};
/** A finger's path from a handle's middle by steps, ending at an offset from it. */
const fingerPath = (from: Element, to: { x: number; y: number }): { x: number; y: number }[] => {
  const start = center(from);
  return [0, 0.25, 0.5, 0.75, 1, 1].map((part) => ({ x: (to.x - start.x) * part, y: (to.y - start.y) * part }));
};
const item = (id: string): HTMLElement => document.querySelector<HTMLElement>(`[data-reorder-item="${id}"]`)!;
const above = (id: string): { x: number; y: number } => ({
  x: center(item(id)).x,
  y: item(id).getBoundingClientRect().top + 4,
});

test("a mouse drags a timeline event by its handle and drops it before the one below the pointer", async () => {
  const screen = await render(<Example />);
  await handle("Park").dropTo(page.getByText("Cafe", { exact: true }), { targetPosition: { x: 4, y: 2 } });
  await expect
    .element(screen.getByRole("status", { name: "Moves" }))
    .toHaveTextContent('[{"itemId":"park","fromListId":"friday","listId":"friday","position":0}]');
  expect(order()).toEqual(["park", "cafe", "museum"]);
  await expect
    .element(screen.getByRole("status", { name: "Reorder status" }))
    .toHaveTextContent("Moved Park to position 1 of 3 in Friday.");
});

test("a fixed event takes no handle, and a drop on it lands beside its neighbour", async () => {
  await render(<Example />);
  expect(document.querySelectorAll('[data-slot="reorder-handle"]')).toHaveLength(3);
  await handle("Museum").dropTo(page.getByText("Start", { exact: true }));
  expect(order()).toEqual(["museum", "cafe", "park"]);
});

test("an item can go to an empty list and a drop where it already was is no move", async () => {
  const screen = await render(<Example />);
  await handle("Museum").dropTo(handle("Museum"));
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("[]");
  await handle("Cafe").dropTo(page.getByTestId("ideas"));
  await expect
    .element(screen.getByRole("status", { name: "Moves" }))
    .toHaveTextContent('[{"itemId":"cafe","fromListId":"friday","listId":"ideas","position":0}]');
  expect(order()).toEqual(["museum", "park", "cafe"]);
});

test("a finger drags at once from the handle, without a long-press", async () => {
  const screen = await render(<Example />);
  await commands.nativeTouch('[aria-label="Reorder Park"]', [fingerPath(handle("Park").element(), above("museum"))]);
  await expect
    .element(screen.getByRole("status", { name: "Moves" }))
    .toHaveTextContent('[{"itemId":"park","fromListId":"friday","listId":"friday","position":1}]');
  expect(order()).toEqual(["cafe", "park", "museum"]);
  expect(document.querySelector("[data-reorder-line]")).toBeNull();
});

test("the label under a finger stays inside the viewport at its far corner", async () => {
  await page.viewport(390, 760);
  await render(<Example />);
  const labels: DOMRect[] = [];
  const record = (): void => {
    const label = document.querySelector('[data-slot="drag-drop-preview"]')!;
    if (label.textContent) labels.push(label.getBoundingClientRect());
  };
  window.addEventListener("pointermove", record);
  await commands.nativeTouch('[aria-label="Reorder Museum"]', [
    fingerPath(handle("Museum").element(), { x: 386, y: 756 }),
  ]);
  window.removeEventListener("pointermove", record);
  const last = labels.at(-1)!;
  expect(last.width).toBeGreaterThan(20);
  expect(last.right).toBeLessThanOrEqual(382);
  expect(last.bottom).toBeLessThanOrEqual(740);
  expect(last.top).toBeGreaterThan(640);
});

test("a tap on the handle and a finger lifted outside every list move nothing", async () => {
  const screen = await render(<Example />);
  await commands.nativeTouch('[aria-label="Reorder Park"]', [[{ x: 0, y: 0 }]]);
  const outside = center(page.getByRole("button", { name: "Undo" }).element());
  await commands.nativeTouch('[aria-label="Reorder Park"]', [fingerPath(handle("Park").element(), outside)]);
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("[]");
  expect(document.querySelector("[data-reorder-line]")).toBeNull();
  expect(document.querySelector("[data-moving]")).toBeNull();
});

test("a finger held at the edge of a scroller scrolls it", async () => {
  await render(<Example height={180} />);
  const scroller = page.getByTestId("scroller").element();
  scroller.scrollTop = 0;
  const bounds = scroller.getBoundingClientRect();
  const path = fingerPath(handle("Cafe").element(), { x: bounds.x + 40, y: bounds.bottom - 4 });
  await commands.nativeTouch('[aria-label="Reorder Cafe"]', [
    [...path, ...Array.from({ length: 40 }, () => path.at(-1)!)],
  ]);
  expect(scroller.scrollTop).toBeGreaterThan(0);
});

test("keys show the place, run on into the next list, and keep focus on the moved item", async () => {
  const screen = await render(<Example />);
  handle("Museum").element().focus();
  await userEvent.keyboard("{ArrowDown}");
  await userEvent.keyboard(" ");
  await expect.element(handle("Museum")).toHaveAttribute("aria-pressed", "true");
  await userEvent.keyboard("{ArrowDown}");
  expect(item("park").dataset.reorderLine).toBe("after");
  await userEvent.keyboard("{ArrowUp}{ArrowUp}");
  expect(item("cafe").dataset.reorderLine).toBe("before");
  await userEvent.keyboard("{ArrowUp}{ArrowDown}{ArrowDown}{ArrowDown}");
  await expect.element(page.getByTestId("ideas")).toHaveAttribute("data-over");
  await userEvent.keyboard("{Enter}");
  await expect
    .element(screen.getByRole("status", { name: "Moves" }))
    .toHaveTextContent('[{"itemId":"museum","fromListId":"friday","listId":"ideas","position":0}]');
  await expect.element(handle("Museum")).toHaveFocus();
});

test("focus follows an item back when the app undoes its move, unless the person went elsewhere", async () => {
  await render(<Example />);
  handle("Museum").element().focus();
  await userEvent.keyboard(" {ArrowDown}{ArrowDown} ");
  await expect.element(handle("Museum")).toHaveFocus();
  // Undone by the app itself, so nothing else takes focus.
  page
    .getByRole("button", { name: "Undo" })
    .element()
    .dispatchEvent(new MouseEvent("click", { bubbles: true }));
  await expect.element(handle("Museum")).toHaveFocus();
  expect(order()).toEqual(["cafe", "museum", "park"]);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect.element(page.getByRole("button", { name: "Undo" })).toHaveFocus();
});

test("leaving the handle or pressing Escape puts the item back", async () => {
  const screen = await render(<Example />);
  handle("Cafe").element().focus();
  await userEvent.keyboard(" {ArrowDown}{Tab}");
  expect(document.querySelector("[data-reorder-line]")).toBeNull();
  let escapes = 0;
  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key === "Escape") escapes += 1;
  };
  document.addEventListener("keydown", onKeyDown);
  handle("Cafe").element().focus();
  await userEvent.keyboard(" {ArrowDown}{Escape}");
  // The Escape that puts the item back does not also close what is around the list.
  expect(escapes).toBe(0);
  await userEvent.keyboard("{Escape}");
  expect(escapes).toBe(1);
  document.removeEventListener("keydown", onKeyDown);
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("[]");
});

test("a disabled reorder keeps its handles and refuses every way to move", async () => {
  const screen = await render(<Example disabled />);
  await handle("Park").dropTo(page.getByText("Cafe", { exact: true }));
  await commands.nativeTouch('[aria-label="Reorder Park"]', [fingerPath(handle("Park").element(), above("cafe"))]);
  handle("Park").element().focus();
  await userEvent.keyboard(" {ArrowUp} ");
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("[]");
});

test("items and timelines outside a Reorder are plain, and a list needs one", () => {
  const plain = renderToString(
    <>
      <ReorderItem itemId="cafe">Cafe</ReorderItem>
      <ReorderHandle itemId="cafe" />
      <Timeline events={[{ id: "cafe", title: "Cafe" }]} />
    </>,
  );
  expect(plain).not.toContain("data-reorder");
  expect(plain).not.toContain("reorder-handle");
  expect(() => renderToString(<ReorderList listId="friday" />)).toThrow("ReorderList requires Reorder.");
});
