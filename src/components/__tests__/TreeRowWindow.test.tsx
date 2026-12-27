import { useRef, type ReactElement } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { expect, test } from "@alexgorbatchev/bun-browser-test/runtime";
import { render } from "@alexgorbatchev/bun-browser-test/react";
import { page, userEvent } from "@alexgorbatchev/bun-browser-test/browser";
import { Tree, hotkeysCoreFeature, selectionFeature, syncDataLoaderFeature, useTree } from "../tree";
import "../../../.storybook/preview.css";

const ROW_HEIGHT = 32;
const names = Array.from({ length: 300 }, (_, index) => `Playlist ${index}`);

function WindowedTree(): ReactElement {
  const viewport = useRef<HTMLDivElement>(null);
  const virtualizerRef = useRef<ReturnType<typeof useVirtualizer<HTMLDivElement, HTMLDivElement>>>(null);
  const tree = useTree<string>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData(),
    isItemFolder: (item) => item.getId() === "root",
    dataLoader: {
      getItem: (id) => (id === "root" ? "Root" : names[Number(id)]!),
      getChildren: (id) => (id === "root" ? names.map((_, index) => String(index)) : []),
    },
    indent: 20,
    // The window mounts the focused row before the tree moves focus to it.
    scrollToItem: (item) => virtualizerRef.current?.scrollToIndex(item.getItemMeta().index),
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  const items = tree.getItems();
  const virtualizer = useVirtualizer<HTMLDivElement, HTMLDivElement>({
    count: items.length,
    getScrollElement: () => viewport.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 2,
    useAnimationFrameWithResizeObserver: true,
  });
  virtualizerRef.current = virtualizer;
  return (
    <div ref={viewport} data-testid="Viewport" className="h-64 overflow-auto">
      <Tree
        tree={tree}
        label="Playlists"
        variant="sidebar"
        rowWindow={{
          height: virtualizer.getTotalSize(),
          rows: virtualizer.getVirtualItems(),
          measure: virtualizer.measureElement,
        }}
      />
    </div>
  );
}

test("a windowed tree mounts only its scroll window and still navigates every item", async () => {
  await render(<WindowedTree />);
  const tree = page.getByRole("tree", { name: "Playlists" });
  await expect.element(page.getByRole("treeitem", { name: "Playlist 0" })).toBeVisible();
  expect(tree.element().querySelectorAll('[role="treeitem"]').length).toBeLessThan(20);
  // Every item keeps its place in the scroll height, mounted or not.
  expect(tree.element().getBoundingClientRect().height).toBeGreaterThan(names.length * 20);
  await userEvent.click(page.getByRole("treeitem", { name: "Playlist 0" }));
  await userEvent.keyboard("{End}");
  await expect.element(page.getByRole("treeitem", { name: "Playlist 299" })).toHaveFocus();
  expect(tree.element().querySelectorAll('[role="treeitem"]').length).toBeLessThan(20);
});
