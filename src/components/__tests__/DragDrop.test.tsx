import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { commands, page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { useState, type ReactElement } from "react";
import { DragDropProvider } from "../DragDropProvider";
import { DragSource } from "../DragSource";
import { DropTarget } from "../DropTarget";
import { Button } from "../Button";
import type { IDragDropItem } from "../../drag-drop/types";
import { renderToString } from "react-dom/server";
import { useDragDrop } from "../../hooks/useDragDrop";
import { useDropTarget } from "../../hooks/useDropTarget";
import { useDragSource } from "../../hooks/useDragSource";
import "../../../.storybook/preview.css";
import {
  Tree,
  TreeItem,
  useTree,
  syncDataLoaderFeature,
  hotkeysCoreFeature,
  selectionFeature,
  dragAndDropFeature,
  keyboardDragAndDropFeature,
  isOrderedDragTarget,
  AssistiveTreeDescription,
} from "../tree";
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuGroup, ContextMenuItem } from "../ContextMenu";
import { Tooltip, TooltipTrigger, TooltipContent } from "../Tooltip";
import { Kanban, type KanbanItem } from "../Kanban";

interface ITreeExampleProps {
  isDisabled?: boolean;
  isComposed?: boolean;
  isLinked?: boolean;
}
interface ITreeData {
  name: string;
  children?: string[];
}
const treeItems: Record<string, ITreeData> = {
  root: { name: "Root", children: ["folder", "first", "second"] },
  folder: { name: "Folder", children: ["child"] },
  child: { name: "Child" },
  first: { name: "First" },
  second: { name: "Second" },
};
function TreeExample({ isDisabled = false, isComposed = false, isLinked = false }: ITreeExampleProps): ReactElement {
  const [result, setResult] = useState("Waiting");
  const [navigations, setNavigations] = useState(0);
  const tree = useTree<ITreeData>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => treeItems[id]!,
      getChildren: (id) =>
        isLinked && id === "root" ? ["first", "second", "folder"] : (treeItems[id]?.children ?? []),
    },
    canReorder: !isLinked,
    indent: 20,
    canDrag: () => !isDisabled,
    onDrop: (items, target) =>
      setResult(
        JSON.stringify({
          ids: items.map((item) => item.getId()),
          parent: target.item.getId(),
          before: isOrderedDragTarget(target) ? target.childIndex : null,
        }),
      ),
    features: [
      syncDataLoaderFeature,
      hotkeysCoreFeature,
      selectionFeature,
      dragAndDropFeature,
      keyboardDragAndDropFeature,
    ],
  });
  return (
    <>
      <Tree
        tree={tree}
        label="Reorder files"
        renderItem={
          isLinked
            ? (item) => (
                <TreeItem
                  item={item}
                  expandOn="disclosure"
                  linkProps={{
                    href: `#${item.getId()}`,
                    onClick: (event) => {
                      event.preventDefault();
                      setNavigations((count) => count + 1);
                    },
                  }}
                  dropHint={{ content: "Drop into folder", open: item.isUnorderedDragTarget() }}
                  endEnhancer={<Button>Inspect {item.getItemName()}</Button>}
                />
              )
            : isComposed
              ? (item) => (
                  <ContextMenu>
                    <Tooltip open={false}>
                      <TooltipTrigger render={<ContextMenuTrigger render={<TreeItem item={item} />} />}>
                        {item.getItemName()}
                      </TooltipTrigger>
                      <TooltipContent>Row information</TooltipContent>
                    </Tooltip>
                    <ContextMenuContent>
                      <ContextMenuGroup>
                        <ContextMenuItem>Inspect {item.getItemName()}</ContextMenuItem>
                      </ContextMenuGroup>
                    </ContextMenuContent>
                  </ContextMenu>
                )
              : undefined
        }
      />
      <AssistiveTreeDescription tree={tree} />
      <output aria-label="Tree drop">{result}</output>
      <output aria-label="Tree navigation">{navigations}</output>
      <output aria-label="Tree drag state">{tree.getState().assistiveDndState ?? 0}</output>
    </>
  );
}

test("linked tree rows retain native pointer dropping and keyboard drop ownership", async () => {
  const screen = await render(<TreeExample isLinked />);
  const first = page.getByRole("treeitem", { name: "First" });
  const folder = page.getByRole("treeitem", { name: "Folder" });
  await first.dropTo(folder);
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["first"],"parent":"folder","before":null}');
  await expect.element(page.getByText("Drop into folder", { exact: true })).not.toBeInTheDocument();
  await page.getByRole("treeitem", { name: "Second" }).click();
  await expect.element(screen.getByRole("status", { name: "Tree navigation" })).toHaveTextContent("1");
  await page.getByRole("button", { name: "Inspect Second" }).click();
  await userEvent.keyboard("{Control>}{Shift>}d{/Shift}{/Control}{ArrowUp}");
  await expect.element(screen.getByRole("status", { name: "Tree drag state" })).toHaveTextContent("0");
  await expect.element(page.getByRole("treeitem", { name: "Second" })).toHaveAttribute("tabindex", "0");
  await expect.element(page.getByRole("button", { name: "Inspect Second" })).toHaveFocus();
  await page.getByRole("treeitem", { name: "Second" }).click();
  await userEvent.keyboard("{Control>}{Shift>}d{/Shift}{/Control}");
  await userEvent.keyboard("{ArrowUp}");
  await expect.element(page.getByText("Drop into folder", { exact: true })).toBeVisible();
  await userEvent.keyboard("{Escape}");
  await expect.element(page.getByText("Drop into folder", { exact: true })).not.toBeInTheDocument();
  await userEvent.keyboard("{Control>}{Shift>}d{/Shift}{/Control}");
  await userEvent.keyboard("{ArrowUp}{Enter}");
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["second"],"parent":"folder","before":null}');
  await expect.element(screen.getByRole("status", { name: "Tree navigation" })).toHaveTextContent("2");
  await expect.element(page.getByText("Drop into folder", { exact: true })).not.toBeInTheDocument();
  await expect.element(page.getByRole("treeitem", { name: "Second" })).toHaveFocus();
});

test("tree drops into a folder and reorders before and after siblings", async () => {
  const screen = await render(<TreeExample />);
  const first = page.getByRole("treeitem", { name: "First" });
  const second = page.getByRole("treeitem", { name: "Second" });
  await first.dropTo(page.getByRole("treeitem", { name: "Folder" }));
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["first"],"parent":"folder","before":null}');
  await second.dropTo(first, { targetPosition: { x: 30, y: 2 } });
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["second"],"parent":"root","before":1}');
  await first.dropTo(second, { targetPosition: { x: 30, y: 26 } });
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["first"],"parent":"root","before":3}');
});

test("composed tree rows preserve native before/after drop geometry through menus and tooltips", async () => {
  const screen = await render(<TreeExample isComposed />);
  const first = page.getByRole("treeitem", { name: "First" });
  const second = page.getByRole("treeitem", { name: "Second" });
  await second.dropTo(first, { targetPosition: { x: 40, y: 2 } });
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["second"],"parent":"root","before":1}');
  await first.dropTo(second, { targetPosition: { x: 40, y: second.element().getBoundingClientRect().height - 2 } });
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["first"],"parent":"root","before":3}');
  await expect.element(first).toHaveFocus();
  await userEvent.keyboard("{ArrowDown}");
  await expect.element(second).toHaveFocus();
});

const springItems: Record<string, ITreeData> = {
  root: { name: "Root", children: ["crates", "inbox", "loose"] },
  crates: { name: "Crates", children: ["house"] },
  house: { name: "House" },
  inbox: { name: "Inbox", children: ["new"] },
  new: { name: "New" },
  loose: { name: "Loose" },
};

function SpringTree({ openDelay = 300 }: { openDelay?: number }): ReactElement {
  const [result, setResult] = useState("Waiting");
  const tree = useTree<ITreeData>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => springItems[id]!,
      getChildren: (id) => springItems[id]?.children ?? [],
    },
    openOnDropDelay: openDelay,
    indent: 20,
    onDrop: (items, target) => setResult(`${items.map((item) => item.getId()).join()} into ${target.item.getId()}`),
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature, dragAndDropFeature],
  });
  return (
    <>
      <Tree
        tree={tree}
        label="Crates"
        showDropIndicator={false}
        renderItem={(item) => (
          <TreeItem
            item={item}
            dropHint={{ content: `Drop into ${item.getItemName()}`, open: item.isUnorderedDragTarget() }}
          />
        )}
      />
      <output aria-label="Spring drop">{result}</output>
    </>
  );
}

test("a hovered folder springs open, describes the drop, and closes again when the drop lands elsewhere", async () => {
  const screen = await render(<SpringTree />);
  const state = await commands.treeHoverDrag("Loose", "Crates", 700, "Inbox");
  expect(state.expanded).toBe("true");
  expect(state.description).toBe("Drop into Crates");
  expect(state.hasIndicator).toBe(false);
  await expect.element(screen.getByRole("status", { name: "Spring drop" })).toHaveTextContent("loose into inbox");
  await expect.element(page.getByRole("treeitem", { name: "Crates" })).toHaveAttribute("aria-expanded", "false");
  await expect.element(page.getByText("Drop into Crates", { exact: true })).not.toBeInTheDocument();
});

test("a folder the drop lands in stays open, and an abandoned drag closes what it opened", async () => {
  const screen = await render(<SpringTree />);
  await commands.treeHoverDrag("Loose", "Crates", 700, "Crates");
  await expect.element(screen.getByRole("status", { name: "Spring drop" })).toHaveTextContent("loose into crates");
  await expect.element(page.getByRole("treeitem", { name: "Crates" })).toHaveAttribute("aria-expanded", "true");
  const state = await commands.treeHoverDrag("Loose", "Inbox", 700, null);
  expect(state.expanded).toBe("true");
  await expect.element(page.getByRole("treeitem", { name: "Inbox" })).toHaveAttribute("aria-expanded", "false");
});

test("a hover shorter than the delay leaves a folder closed", async () => {
  // A delay no hover here reaches, however long a loaded machine takes to move the pointer.
  await render(<SpringTree openDelay={30_000} />);
  const state = await commands.treeHoverDrag("Loose", "Crates", 100, "Inbox");
  expect(state.expanded).toBe("false");
  await expect.element(page.getByRole("treeitem", { name: "Crates" })).toHaveAttribute("aria-expanded", "false");
});

test("nested outdenting places the insertion line after the complete subtree", async () => {
  const screen = await render(<TreeExample />);
  await page.getByRole("treeitem", { name: "Folder" }).click();
  const geometry = await commands.treeDropGeometry("Second", "Child", "First");
  expect(geometry.lineCenter).toBeCloseTo(geometry.expectedTop, 0);
  expect(geometry.lineLeft).toBeCloseTo(geometry.expectedLeft, 0);
  await expect
    .element(screen.getByRole("status", { name: "Tree drop" }))
    .toHaveTextContent('{"ids":["second"],"parent":"root","before":1}');
});

test("tree rejects disabled dragging", async () => {
  const screen = await render(<TreeExample isDisabled />);
  await page.getByRole("treeitem", { name: "First" }).dropTo(page.getByRole("treeitem", { name: "Folder" }));
  await expect.element(screen.getByRole("status", { name: "Tree drop" })).toHaveTextContent("Waiting");
});

test("tree keyboard dragging can be cancelled and completed", async () => {
  const screen = await render(<TreeExample />);
  await page.getByRole("treeitem", { name: "Second" }).click();
  await userEvent.keyboard("{Control>}{Shift>}d{/Shift}{/Control}");
  await userEvent.keyboard("{ArrowUp}{Escape}");
  await expect.element(screen.getByRole("status", { name: "Tree drop" })).toHaveTextContent("Waiting");
  await userEvent.keyboard("{Control>}{Shift>}d{/Shift}{/Control}");
  await userEvent.keyboard("{ArrowUp}{Enter}");
  await expect.element(screen.getByRole("status", { name: "Tree drop" })).not.toHaveTextContent("Waiting");
});

test("requires a provider for drag and drop hooks", () => {
  function Probe(): ReactElement {
    const context = useDragDrop();
    return <p>{context.active?.type}</p>;
  }
  expect(() => renderToString(<Probe />)).toThrow("Drag and drop requires DragDropProvider.");
  function SourceProbe(): ReactElement {
    const source = useDragSource({ type: "application/x-test", data: null, labels: ["Probe"] });
    return <p>{String(source.isDragging)}</p>;
  }
  expect(() => renderToString(<SourceProbe />)).toThrow("Drag and drop requires DragDropProvider.");
});

interface IExampleProps {
  type?: string;
  labels?: readonly string[] | (() => readonly string[]);
  getAnnouncement?: (item: IDragDropItem) => string | undefined;
  disabled?: boolean;
  canDrop?: (item: IDragDropItem) => boolean;
}

function Example({
  type = "application/x-test",
  labels = ["First light"],
  disabled,
  canDrop,
  getAnnouncement,
}: IExampleProps): ReactElement {
  const [result, setResult] = useState("Waiting");
  return (
    <DragDropProvider>
      <div className="flex gap-12 p-8">
        <DragSource type={type} data={{ title: "First light" }} labels={labels} disabled={disabled} render={<Button />}>
          Source
        </DragSource>
        <DropTarget
          accept={["application/x-test"]}
          canDrop={canDrop}
          getAnnouncement={getAnnouncement}
          getDropEffect={(_item, event) => (event.altKey ? "copy" : "move")}
          onDrop={(item, event) =>
            setResult(
              JSON.stringify({ data: item.data, alt: event.altKey, text: event.dataTransfer.getData("text/plain") }),
            )
          }
          render={<Button variant="outline" />}
        >
          Target
        </DropTarget>
        <output aria-label="Result">{result}</output>
      </div>
    </DragDropProvider>
  );
}

test("native dragging transfers the payload and labels and cleans up its preview", async () => {
  const screen = await render(<Example />);
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await expect
    .element(screen.getByRole("status", { name: "Result" }))
    .toHaveTextContent('{"data":{"title":"First light"},"alt":false,"text":"First light"}');
  await expect.element(screen.getByRole("status", { name: "Drag status" })).toHaveTextContent("");
});

test("a source derives its labels when the drag starts", async () => {
  let reads = 0;
  const labels = (): readonly string[] => {
    reads += 1;
    return ["First light", "Low orbit"];
  };
  const screen = await render(<Example labels={labels} />);
  expect(reads).toBe(0);
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await expect
    .element(screen.getByRole("status", { name: "Result" }))
    .toHaveTextContent(String.raw`{"data":{"title":"First light"},"alt":false,"text":"First light\nLow orbit"}`);
  expect(reads).toBe(1);
});

test("the drag status announces the hovered target's effect", async () => {
  const screen = await render(<Example getAnnouncement={(item) => `Move ${item.labels.length} item to Target`} />);
  const status = screen.getByRole("status", { name: "Drag status" }).element();
  await expect.element(status).toHaveAttribute("aria-atomic", "true");
  const announced: string[] = [];
  const observer = new MutationObserver(() => announced.push(status.textContent ?? ""));
  observer.observe(status, { childList: true, characterData: true, subtree: true });
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  observer.disconnect();
  expect(announced).toContain("1 item being dragged");
  expect(announced).toContain("Move 1 item to Target");
  await expect.element(status).toHaveTextContent("");
});

test("Alt is preserved for native copy operations", async () => {
  const screen = await render(<Example />);
  await userEvent.keyboard("{Alt>}");
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await userEvent.keyboard("{/Alt}");
  await expect
    .element(screen.getByRole("status", { name: "Result" }))
    .toHaveTextContent('{"data":{"title":"First light"},"alt":true,"text":"First light"}');
});

test("retains accepted feedback after leaving a target so exit hints keep their meaning", async () => {
  function FeedbackTarget(): ReactElement {
    const target = useDropTarget({
      accept: ["application/x-test"],
      getDropEffect: (_item, event) => (event.altKey ? "copy" : "move"),
      onDrop: () => {},
    });
    return (
      <>
        <Button {...target.props}>Target</Button>
        <output aria-label="Feedback">{JSON.stringify(target.feedback)}</output>
        <output aria-label="Hovering">{String(target.isOver)}</output>
      </>
    );
  }
  const screen = await render(
    <DragDropProvider>
      <div className="flex gap-12 p-8">
        <DragSource
          type="application/x-test"
          data={{ title: "First light" }}
          labels={["First light"]}
          render={<Button />}
        >
          Source
        </DragSource>
        <FeedbackTarget />
      </div>
    </DragDropProvider>,
  );
  await userEvent.keyboard("{Alt>}");
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await userEvent.keyboard("{/Alt}");
  await expect.element(screen.getByRole("status", { name: "Hovering" })).toHaveTextContent("false");
  await expect
    .element(screen.getByRole("status", { name: "Feedback" }))
    .toHaveTextContent('{"type":"application/x-test","isAlt":true,"effect":"copy"}');
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await expect
    .element(screen.getByRole("status", { name: "Feedback" }))
    .toHaveTextContent('{"type":"application/x-test","isAlt":false,"effect":"move"}');
});

test.each([
  { type: "application/x-unrelated" },
  { canDrop: () => false },
  { disabled: true },
  { labels: [] },
  { labels: () => [] },
])("rejects unavailable or unrelated drag operations %#", async (options) => {
  const screen = await render(<Example {...options} />);
  await page.getByRole("button", { name: "Source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await expect.element(screen.getByRole("status", { name: "Result" })).toHaveTextContent("Waiting");
});

test("accepts native drags that started outside the provider and preserves non-JSON text", async () => {
  function ExternalExample(): ReactElement {
    const [result, setResult] = useState("");
    return (
      <div className="flex gap-12 p-8">
        <button
          type="button"
          draggable
          onDragStart={(event) => event.dataTransfer.setData("text/plain", "External text")}
        >
          External source
        </button>
        <DragDropProvider>
          <DropTarget
            accept={["text/plain"]}
            onDrop={(item) => setResult(JSON.stringify(item.data))}
            render={<Button />}
          >
            Target
          </DropTarget>
        </DragDropProvider>
        <output aria-label="Result">{result}</output>
      </div>
    );
  }
  const screen = await render(<ExternalExample />);
  await page.getByRole("button", { name: "External source" }).dropTo(page.getByRole("button", { name: "Target" }));
  await expect.element(screen.getByRole("status", { name: "Result" })).toHaveTextContent('"External text"');
});

const kanbanColumns = [
  { id: "todo", label: "To do" },
  { id: "doing", label: "In progress" },
  { id: "done", label: "Done" },
];
// Within the test viewport: the harness cannot drag across a page wider than its frame.
function MovableBoard(): ReactElement {
  const [items, setItems] = useState<KanbanItem[]>([
    { id: "a", title: "Design", columnId: "todo" },
    { id: "b", title: "Build", columnId: "todo" },
    { id: "c", title: "Review", columnId: "doing" },
  ]);
  const [moves, setMoves] = useState<string[]>([]);
  const [refused, setRefused] = useState("");
  return (
    <div className="grid gap-4 p-4">
      <Kanban
        label="Sprint board"
        columns={kanbanColumns}
        items={items}
        moveControls={false}
        onItemsChange={(next, move) => {
          setItems(next);
          setMoves((current) => [...current, `${move.item.title} → ${move.columnId} before ${move.beforeId ?? "end"}`]);
        }}
        getMoveRefusal={(item, target) =>
          target.columnId === "done" && item.id !== "c" ? "Only reviewed work goes to Done" : undefined
        }
        onMoveRefused={(item, reason) => setRefused(`${item.title}: ${reason}`)}
      />
      <output aria-label="Moves">{moves.join("; ")}</output>
      <output aria-label="Refused">{refused}</output>
    </div>
  );
}

test("a movable board drops a card before the card it lands on, or at a column's end", async () => {
  const screen = await render(<MovableBoard />);
  await page.getByRole("group", { name: "Build" }).dropTo(page.getByRole("group", { name: "Review" }));
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("Build → doing before c");
  await expect
    .element(screen.getByRole("region", { name: "In progress" }).getByRole("group").first())
    .toHaveAccessibleName("Build");
  await page
    .getByRole("group", { name: "Design" })
    .dropTo(page.getByRole("region", { name: "In progress" }).getByRole("heading", { name: "In progress" }));
  await expect
    .element(screen.getByRole("status", { name: "Moves" }))
    .toHaveTextContent("Build → doing before c; Design → doing before end");
  await expect.element(screen.getByLabelText("To do count")).toHaveTextContent("0");
});

test("a movable board drops nothing on a refused place and reports why once the drag ends", async () => {
  const screen = await render(<MovableBoard />);
  await page
    .getByRole("group", { name: "Design" })
    .dropTo(page.getByRole("region", { name: "Done" }).getByRole("heading", { name: "Done" }));
  await expect
    .element(screen.getByRole("status", { name: "Refused" }))
    .toHaveTextContent("Design: Only reviewed work goes to Done");
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("");
  await expect.element(screen.getByLabelText("Done count")).toHaveTextContent("0");
  // The reason shows only while a drag is over the column.
  await expect
    .element(screen.getByRole("region", { name: "Done" }).getByText("Only reviewed work goes to Done"))
    .not.toBeInTheDocument();
  // A card dropped where it already is makes no move, and no refusal either.
  await page.getByRole("group", { name: "Review" }).dropTo(page.getByRole("heading", { name: "In progress" }));
  await expect.element(screen.getByRole("status", { name: "Moves" })).toHaveTextContent("");
});
