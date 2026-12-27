import type { Meta, ReactRenderer } from "storybook-react-rsbuild";
import { EllipsisIcon, InfoIcon, PencilIcon, ScanSearchIcon } from "lucide-react";
import type { StoryAnnotations } from "storybook/internal/types";
import { expect, within, waitFor, fn } from "storybook/test";
import {
  Tree,
  TreeItem,
  TreeItemAction,
  TreeItemDot,
  TreeItemStatusIcon,
  useTree,
  syncDataLoaderFeature,
  hotkeysCoreFeature,
  selectionFeature,
  type ItemInstance,
} from "../../tree";
import { Button } from "../../Button";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
} from "../../ContextMenu";
import { DropdownMenu, DropdownMenuContent } from "../../DropdownMenu";
import { IconText } from "../../IconText";
import { InlineEdit } from "../../InlineEdit";
import { useRef, useState } from "react";
import type { TreeItemStatus } from "../../tree";
import type { MenuPoint } from "../../../menu/types";
type Item = {
  name: string;
  children?: string[];
};
const items: Record<string, Item> = {
  root: { name: "Root", children: ["src", "readme"] },
  src: { name: "Source", children: ["button", "input"] },
  button: { name: "Button.tsx" },
  input: { name: "Input.tsx" },
  readme: { name: "README.md" },
};
const action = fn();
const navigate = fn();
const primary = fn();
const sourceLinkRef = fn();
const sourceRowRef = fn();
const renderedLinkClick = fn();
function LinkExample() {
  const [hintOpen, setHintOpen] = useState(false);
  const tree = useTree<Item>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => items[id]!,
      getChildren: (id) => items[id]?.children ?? [],
    },
    onPrimaryAction: primary,
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  return (
    <div className="flex flex-col items-start gap-2 [&>[role=tree]]:w-full">
      <Button onClick={() => setHintOpen((open) => !open)}>
        <InfoIcon aria-hidden="true" data-icon="inline-start" />
        Toggle drop hint
      </Button>
      <Tree
        tree={tree}
        label="Linked files"
        renderItem={(item) => (
          <ContextMenu>
            <TreeItem
              item={item}
              expandOn="disclosure"
              render={<ContextMenuTrigger />}
              ref={item.getId() === "src" ? sourceRowRef : undefined}
              linkProps={{
                render: <a onClick={renderedLinkClick} />,
                href: `#${item.getId()}`,
                ref: item.getId() === "src" ? sourceLinkRef : undefined,
                "aria-current": item.getId() === "src" ? "page" : undefined,
                onClick: (event) => {
                  navigate(item.getId(), event.defaultPrevented, event.ctrlKey, event.metaKey);
                  event.preventDefault();
                },
              }}
              dropHint={{ content: "Move to folder", open: hintOpen && item.getId() === "src" }}
              endEnhancer={
                <Button aria-label={`Inspect ${item.getItemName()}`} onClick={action}>
                  <ScanSearchIcon aria-hidden="true" data-icon="inline-start" />
                  Inspect
                </Button>
              }
            />
            <ContextMenuContent>
              <ContextMenuGroup>
                <ContextMenuItem onClick={action}>Details {item.getItemName()}</ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        )}
      />
    </div>
  );
}
function ConstrainedRow({ item }: { item: ItemInstance<Item> }) {
  const row = useRef<HTMLDivElement>(null);
  const [point, setPoint] = useState<MenuPoint>();
  const name = item.getItemName();
  const openActions = () => {
    const box = row.current?.getBoundingClientRect();
    if (box) setPoint({ clientX: box.left, clientY: box.top, height: box.height });
  };
  const width = "max-w-[min(22rem,calc(100vw-1rem))]";
  const inspect = (
    <ContextMenuGroup>
      <ContextMenuItem onClick={action}>
        <IconText startEnhancer={<ScanSearchIcon aria-hidden="true" />}>Inspect {name}</IconText>
      </ContextMenuItem>
    </ContextMenuGroup>
  );
  return (
    <DropdownMenu open={point !== undefined} onOpenChange={(open) => !open && setPoint(undefined)}>
      <ContextMenu>
        <ContextMenuTrigger
          render={
            <TreeItem
              ref={row}
              item={item}
              preserveFileExtension
              expandOn="disclosure"
              description="1234"
              descriptionLabel="1234 files"
              onKeyDown={(event) => {
                if (
                  event.target !== event.currentTarget ||
                  (event.key !== "ContextMenu" && !(event.shiftKey && event.key === "F10"))
                )
                  return;
                event.preventDefault();
                openActions();
              }}
              actions={
                <TreeItemAction
                  aria-label={`Actions for ${name}`}
                  aria-haspopup="menu"
                  aria-expanded={point !== undefined}
                  onClick={openActions}
                >
                  <EllipsisIcon />
                </TreeItemAction>
              }
            />
          }
        />
        <ContextMenuContent className={width}>{inspect}</ContextMenuContent>
      </ContextMenu>
      <DropdownMenuContent point={point} className={width} finalFocus={row}>
        {inspect}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Example({ isComposed = false, isConstrained = false }: { isComposed?: boolean; isConstrained?: boolean }) {
  const tree = useTree<Item>({
    rootItemId: "root",
    getItemName: (item) => {
      const { name } = item.getItemData();
      return isConstrained ? name.replace(/(\.[^.]+)?$/, " with a very long descriptive name$1") : name;
    },
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => {
        const item = items[id];
        if (!item) throw new Error(`Unknown item ${id}`);
        return item;
      },
      getChildren: (id) => items[id]?.children ?? [],
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  return (
    <Tree
      tree={tree}
      label="Project files"
      variant={isComposed ? "sidebar" : "default"}
      renderItem={
        isConstrained
          ? (item) => <ConstrainedRow item={item} />
          : isComposed
            ? (item) => (
                <ContextMenu>
                  <ContextMenuTrigger
                    render={
                      <TreeItem
                        item={item}
                        expandOn="doubleClick"
                        endEnhancer={
                          <Button size="sm" variant="ghost" onClick={action}>
                            <EllipsisIcon data-icon="inline-start" />
                            Actions for {item.getItemName()}
                          </Button>
                        }
                      />
                    }
                  />
                  <ContextMenuContent>
                    <ContextMenuGroup>
                      <ContextMenuItem onClick={action}>
                        <IconText startEnhancer={<ScanSearchIcon aria-hidden="true" />}>
                          Inspect {item.getItemName()}
                        </IconText>
                      </ContextMenuItem>
                    </ContextMenuGroup>
                  </ContextMenuContent>
                </ContextMenu>
              )
            : undefined
      }
    />
  );
}
type StoryArgs = Record<string, never>;
const meta: Meta<StoryArgs> = {
  title: "@alexgorbatchev/shadcn/components/navigation/Tree",
  tags: ["autodocs", "test"],
  render: () => <Example />,
};
export default meta;
type Story = StoryAnnotations<ReactRenderer, StoryArgs>;
export const LinkRows: Story = {
  render: () => <LinkExample />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const source = await canvas.findByRole("treeitem", { name: "Source" });
    await expect(source.tagName).toBe("A");
    await expect(source.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);
    await expect(source).toHaveAttribute("href", "#src");
    await expect(source).toHaveAttribute("aria-current", "page");
    await expect(sourceLinkRef).toHaveBeenLastCalledWith(source);
    await expect(sourceRowRef).toHaveBeenLastCalledWith(source.parentElement);
    await expect(source.parentElement).not.toHaveAttribute("tabindex");
    await expect(source.querySelector("button")).toBeNull();
    await userEvent.click(source);
    await expect(navigate).toHaveBeenLastCalledWith("src", false, false, false);
    await expect(primary).not.toHaveBeenCalled();
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await expect(source).toHaveAttribute("aria-selected", "true");
    await expect(source).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(navigate).toHaveBeenCalledTimes(2);
    await userEvent.keyboard("{Control>}");
    await userEvent.click(source);
    await userEvent.keyboard("{/Control}");
    await expect(navigate).toHaveBeenLastCalledWith("src", false, true, false);
    await expect(primary).not.toHaveBeenCalled();
    await userEvent.keyboard("{ArrowRight}");
    await expect(source).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{ArrowDown}");
    const child = canvas.getByRole("treeitem", { name: "Button.tsx" });
    await waitFor(() => expect(child).toHaveFocus());
    await expect(
      canvas.getByRole("tree", { name: "Linked files" }).querySelectorAll('[role="treeitem"][tabindex="0"]'),
    ).toHaveLength(1);
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(source).toHaveFocus());
    await userEvent.click(canvas.getByLabelText("Collapse Source"));
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await expect(navigate).toHaveBeenCalledTimes(3);
    await userEvent.click(canvas.getByRole("button", { name: "Inspect Source" }));
    await expect(action).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{ArrowDown}");
    await expect(source).toHaveAttribute("tabindex", "0");
    await expect(canvas.getByRole("treeitem", { name: "README.md" })).toHaveAttribute("tabindex", "-1");
    await userEvent.keyboard("{Enter}");
    await expect(action).toHaveBeenCalledTimes(2);
    await userEvent.keyboard("[Space]");
    await expect(action).toHaveBeenCalledTimes(3);
    await expect(navigate).toHaveBeenCalledTimes(3);
    await expect(primary).not.toHaveBeenCalled();
    await userEvent.pointer({ target: source, keys: "[MouseRight]" });
    const menu = await within(canvasElement.ownerDocument.body).findByRole("menuitem", { name: "Details Source" });
    await waitFor(() => expect(menu).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await userEvent.click(source);
    await expect(navigate).toHaveBeenCalledTimes(4);
    await expect(renderedLinkClick).toHaveBeenCalledTimes(4);
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(canvas.getByRole("treeitem", { name: "README.md" })).toHaveFocus());
  },
};
export const ControlledDropHint: Story = {
  render: () => <LinkExample />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const document = canvasElement.ownerDocument;
    await expect(document.querySelector('[data-slot="tooltip-content"]')).not.toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Toggle drop hint" }));
    await waitFor(() =>
      expect(document.querySelector('[data-slot="tooltip-content"]')).toHaveTextContent("Move to folder"),
    );
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).toBeVisible());
    await userEvent.click(canvas.getByRole("button", { name: "Toggle drop hint" }));
    await waitFor(() => expect(document.querySelector('[data-slot="tooltip-content"]')).not.toBeInTheDocument());
  },
};
export const ConstrainedRows: Story = {
  render: () => (
    <div className="w-[260px]">
      <Example isComposed isConstrained />
    </div>
  ),
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const tree = canvas.getByRole("tree", { name: "Project files" });
    const row = await canvas.findByRole("treeitem", { name: "Source with a very long descriptive name" });
    // An action's hit area ends at the row's edge, so the tree never scrolls sideways inside a sidebar.
    await expect(tree.scrollWidth).toBe(tree.clientWidth);
    const count = within(row).getByText("1234", { exact: true });
    // The count describes the row instead of joining its name, and the row action is a pointer target, not a Tab stop.
    await expect(row).toHaveAccessibleDescription("1234 files");
    const actions = within(row).getByLabelText("Actions for Source with a very long descriptive name");
    await expect(actions).toHaveAttribute("tabindex", "-1");
    const file = canvas.getByRole("treeitem", { name: "README with a very long descriptive name.md" });
    const fileName = within(file).getByTitle("README with a very long descriptive name.md");
    const stem = within(fileName).getByText("README with a very long descriptive name");
    const extension = within(fileName).getByText(".md");
    const folderName = within(row).getByText("Source with a very long descriptive name");
    await expect(fileName.getBoundingClientRect().left).toBe(folderName.getBoundingClientRect().left);
    await expect(stem.scrollWidth).toBeGreaterThan(stem.clientWidth);
    await expect(extension.getBoundingClientRect().right).toBeLessThanOrEqual(fileName.getBoundingClientRect().right);
    await expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(tree.getBoundingClientRect().right);
    await expect(actions.getBoundingClientRect().right).toBeLessThanOrEqual(tree.getBoundingClientRect().right);
    await userEvent.click(row);
    await expect(row).toHaveAttribute("aria-expanded", "false");
    const disclosure = within(row).getByLabelText("Expand Source with a very long descriptive name");
    await expect(getComputedStyle(disclosure).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await userEvent.hover(disclosure);
    await waitFor(() => expect(disclosure.getAnimations()).toHaveLength(0));
    await expect(getComputedStyle(disclosure).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await userEvent.click(disclosure);
    await userEvent.unhover(disclosure);
    await waitFor(() => expect(disclosure.getAnimations()).toHaveLength(0));
    await expect(getComputedStyle(disclosure).backgroundColor).toBe("rgba(0, 0, 0, 0)");
    await expect(row).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("treeitem", { name: "Button with a very long descriptive name.tsx" })).toBeVisible();
    await userEvent.click(within(row).getByLabelText("Collapse Source with a very long descriptive name"));
    await expect(row).toHaveAttribute("aria-expanded", "false");
    file.focus();
    await userEvent.keyboard("{Shift>}{F10}{/Shift}");
    const inspect = await within(canvasElement.ownerDocument.body).findByRole("menuitem", {
      name: "Inspect README with a very long descriptive name.md",
    });
    await waitFor(() => expect(inspect).toBeVisible());
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(file).toHaveFocus());
  },
};
export const Default: Story = {
  play: async ({ canvasElement, userEvent }) => {
    const c = within(canvasElement);
    const source = await c.findByRole("treeitem", { name: "Source" });
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(source);
    await expect(source).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(c.getByRole("treeitem", { name: "Button.tsx" })).toHaveFocus());
    await userEvent.keyboard("{Control>}[Space]{/Control}");
    await expect(c.getByRole("treeitem", { name: "Button.tsx" })).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(source).toHaveFocus());
    await userEvent.keyboard("{ArrowLeft}");
    await expect(source).toHaveAttribute("aria-expanded", "false");
  },
};
export const ComposedRows: Story = {
  render: () => <Example isComposed />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const source = await canvas.findByRole("treeitem", { name: "Source" });
    await userEvent.click(source);
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await expect(source).toHaveAttribute("aria-selected", "true");
    await userEvent.click(canvas.getByRole("button", { name: "Actions for Source" }));
    await expect(action).toHaveBeenCalledTimes(1);
    await userEvent.keyboard("{ArrowDown}");
    await expect(source).toHaveAttribute("tabindex", "0");
    await expect(canvas.getByRole("treeitem", { name: "README.md" })).toHaveAttribute("tabindex", "-1");
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await userEvent.dblClick(source);
    await expect(source).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByRole("treeitem", { name: "Button.tsx" })).toBeVisible();
    source.focus();
    await userEvent.keyboard("{Enter}");
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    await expect(source).toHaveAttribute("aria-expanded", "true");
    await userEvent.pointer({ target: source, keys: "[MouseRight]" });
    await waitFor(() =>
      expect(within(canvasElement.ownerDocument.body).getByRole("menuitem", { name: "Inspect Source" })).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
    await userEvent.click(source);
    await userEvent.keyboard("{Control>}");
    await userEvent.click(canvas.getByRole("treeitem", { name: "README.md" }));
    await userEvent.keyboard("{/Control}");
    await expect(source).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("treeitem", { name: "README.md" })).toHaveAttribute("aria-selected", "true");
    await userEvent.click(source);
    await userEvent.keyboard("{Shift>}");
    await userEvent.click(canvas.getByRole("treeitem", { name: "README.md" }));
    await userEvent.keyboard("{/Shift}");
    await expect(canvas.getByRole("treeitem", { name: "Button.tsx" })).toHaveAttribute("aria-selected", "true");
  },
};

function EditableExample() {
  const [titles, setTitles] = useState<Record<string, string>>({});
  const [edit, setEdit] = useState<{ id: string; draft: string }>();
  const tree = useTree<Item>({
    rootItemId: "root",
    getItemName: (item) => titles[item.getId()] ?? item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => items[id]!,
      getChildren: (id) => items[id]?.children ?? [],
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  const endEdit = (id: string) => setEdit((current) => (current?.id === id ? undefined : current));
  return (
    <Tree
      tree={tree}
      label="Editable files"
      renderItem={(item) => {
        const id = item.getId();
        const name = item.getItemName();
        const draft = edit?.id === id ? edit : undefined;
        return (
          <TreeItem
            item={item}
            isEditing={draft !== undefined}
            endEnhancer={
              <Button size="sm" variant="outline" onClick={() => setEdit({ id, draft: name })}>
                <PencilIcon aria-hidden="true" data-icon="inline-start" />
                Rename {name}
              </Button>
            }
          >
            {draft ? (
              <InlineEdit
                label="File title"
                value={draft.draft}
                onValueChange={(value) => setEdit({ id, draft: value })}
                onCommit={(value) => {
                  setTitles((current) => ({ ...current, [id]: value }));
                  endEdit(id);
                }}
                onCancel={() => endEdit(id)}
              />
            ) : (
              name
            )}
          </TreeItem>
        );
      }}
    />
  );
}

export const EditableRows: Story = {
  render: () => <EditableExample />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const source = await canvas.findByRole("treeitem", { name: "Source" });
    await userEvent.click(canvas.getByRole("button", { name: "Rename README.md" }));
    const fileEditor = canvas.getByRole("textbox", { name: "File title" });
    await expect(fileEditor).toHaveFocus();
    await expect(fileEditor).toHaveValue("README.md");
    await expect(canvas.getByRole("treeitem", { name: "README.md" })).toHaveAttribute("draggable", "false");
    await userEvent.clear(fileEditor);
    await userEvent.type(fileEditor, "Guide.md");
    await userEvent.keyboard("{Enter}");
    await expect(fileEditor).not.toBeInTheDocument();
    await expect(canvas.getByRole("treeitem", { name: "Guide.md" })).toBeVisible();
    await expect(source).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Rename Source" }));
    const editor = canvas.getByRole("textbox", { name: "File title" });
    await expect(editor).toHaveFocus();
    await expect(source).toHaveAttribute("draggable", "false");
    await userEvent.type(editor, "Unsaved");
    await userEvent.keyboard("{Escape}");
    await expect(canvas.queryByRole("textbox", { name: "File title" })).not.toBeInTheDocument();
    await expect(source).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(canvas.getByRole("button", { name: "Rename Source" }));
    await expect(canvas.getByRole("textbox", { name: "File title" })).toHaveValue("Source");
    await userEvent.clear(canvas.getByRole("textbox", { name: "File title" }));
    await userEvent.type(canvas.getByRole("textbox", { name: "File title" }), "Renamed");
    await userEvent.keyboard("{Enter}");
    await expect(canvas.queryByRole("textbox", { name: "File title" })).not.toBeInTheDocument();
    await expect(canvas.getByRole("treeitem", { name: "Renamed" })).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Rename Guide.md" }));
    await expect(canvas.getByRole("textbox", { name: "File title" })).toHaveValue("Guide.md");
    await userEvent.clear(canvas.getByRole("textbox", { name: "File title" }));
    await userEvent.type(canvas.getByRole("textbox", { name: "File title" }), "Unsaved.md");
    await userEvent.keyboard("{Escape}");
    await expect(canvas.getByRole("treeitem", { name: "Guide.md" })).toBeVisible();
    await expect(canvas.getByRole("treeitem", { name: "Renamed" })).toBeVisible();
  },
};

const completedItems = new Set(["readme", "input"]);

function DimmedExample() {
  const tree = useTree<Item>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => {
        const item = items[id];
        if (!item) throw new Error("Unknown tree item");
        return item;
      },
      getChildren: (id) => items[id]?.children ?? [],
    },
    initialState: { expandedItems: ["src"] },
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  return (
    <Tree
      tree={tree}
      label="Review queue"
      variant="sidebar"
      renderItem={(item) => (
        <TreeItem
          item={item}
          isDimmed={completedItems.has(item.getId())}
          endEnhancer={completedItems.has(item.getId()) ? <span>Done</span> : null}
        />
      )}
    />
  );
}

/** The colour of a row's label, which a dimmed row turns to the muted text colour. */
function labelColor(row: HTMLElement): string {
  const label = row.querySelector("[data-slot='tree-item-label']");
  return label ? getComputedStyle(label).color : "missing label";
}

/** The opacity of a row's kind icon, which a dimmed row fades; the row itself stays opaque. */
function iconOpacity(row: HTMLElement): string {
  const icon = row.querySelector("[data-slot='tree-item-label']")?.previousElementSibling;
  return icon ? getComputedStyle(icon).opacity : "missing icon";
}

export const DimmedRows: Story = {
  render: () => <DimmedExample />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const readme = await canvas.findByRole("treeitem", { name: "README.md" });
    const source = canvas.getByRole("treeitem", { name: "Source" });
    const input = () => canvas.getByRole("treeitem", { name: "Input.tsx" });
    await expect(readme).toHaveAttribute("data-dimmed");
    await expect(source).not.toHaveAttribute("data-dimmed");
    const full = labelColor(source);
    const quiet = labelColor(readme);
    await expect(quiet).not.toBe(full);
    await expect(iconOpacity(readme)).toBe("0.7");
    await expect(getComputedStyle(readme).opacity).toBe("1");
    await expect(labelColor(input())).toBe(quiet);
    await expect(getComputedStyle(source).opacity).toBe("1");
    await userEvent.click(canvas.getByRole("treeitem", { name: "Button.tsx" }));
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(input()).toHaveFocus());
    await waitFor(() => expect(labelColor(input())).toBe(full));
    await userEvent.keyboard("{Enter}");
    await expect(input()).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{ArrowDown}");
    await waitFor(() => expect(readme).toHaveFocus());
    await waitFor(() => expect(labelColor(input())).toBe(quiet));
    await expect(labelColor(readme)).toBe(full);
    await expect(iconOpacity(readme)).toBe("1");
  },
};

const newItems: Record<string, { reason: string }> = {
  readme: { reason: "Done · Reply" },
  button: { reason: "New round" },
};

function NewActivityExample() {
  const tree = useTree<Item>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData().name,
    isItemFolder: (item) => Boolean(item.getItemData().children),
    dataLoader: {
      getItem: (id) => {
        const item = items[id];
        if (!item) throw new Error("Unknown tree item");
        return item;
      },
      getChildren: (id) => items[id]?.children ?? [],
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  return (
    <Tree
      tree={tree}
      label="Inbox"
      variant="sidebar"
      renderItem={(item) => {
        const isNew = item.getId() in newItems;
        // A collapsed folder rolls up the new rows inside it as a dot with their count.
        const isCollapsedFolder = item.isFolder() && !item.isExpanded();
        return (
          <TreeItem
            item={item}
            isDimmed={completedItems.has(item.getId())}
            isUnread={isNew}
            endEnhancer={completedItems.has(item.getId()) ? <span>Done</span> : null}
            marker={isNew ? <TreeItemDot /> : isCollapsedFolder ? <TreeItemDot count={1} /> : undefined}
            descriptionLabel={newItems[item.getId()]?.reason ?? (isCollapsedFolder ? "1 new item" : undefined)}
          />
        );
      }}
    />
  );
}

export const NewActivity: Story = {
  render: () => <NewActivityExample />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    const readme = await canvas.findByRole("treeitem", { name: "README.md" });
    const source = canvas.getByRole("treeitem", { name: "Source" });
    const marker = (row: HTMLElement) => row.querySelector<HTMLElement>("[data-slot='tree-item-marker']");
    // A settled row stays quiet while its new-activity dot keeps its full colour.
    await expect(labelColor(readme)).not.toBe(labelColor(source));
    await expect(marker(readme)).not.toBeNull();
    await expect(getComputedStyle(marker(readme) ?? readme).opacity).toBe("1");
    await expect(readme).toHaveAccessibleDescription("Done · Reply");
    await expect(getComputedStyle(readme.querySelector(".truncate") ?? readme).fontWeight).toBe("600");
    await expect(source).toHaveAccessibleDescription("1 new item");
    await expect(marker(source)?.textContent).toBe("1");
    await userEvent.click(source);
    await waitFor(() => expect(source).toHaveAttribute("aria-expanded", "true"));
    await expect(marker(source)).toBeNull();
    const button = canvas.getByRole("treeitem", { name: "Button.tsx" });
    await expect(button).toHaveAccessibleDescription("New round");
    await expect(marker(button)?.textContent).toBe("");
  },
};

const statusRows: Record<string, TreeItemStatus | null> = {
  "Choose a hero direction": "needs-answers",
  "Pricing page copy": "needs-review",
  "Brand questionnaire": "unsent",
  "Interview 35": "failed",
  "Interview 02": "held",
  "Plan comparison": "handed-back",
  "Navigation IA": "handed-back-unsent",
  "Draft only": null,
};
const waitingStatuses = new Set<TreeItemStatus>(["needs-answers", "needs-review", "unsent", "failed"]);

function StatusRowsExample() {
  const tree = useTree<string>({
    rootItemId: "root",
    getItemName: (item) => item.getItemData(),
    isItemFolder: (item) => item.getId() === "root",
    dataLoader: { getItem: (id) => id, getChildren: (id) => (id === "root" ? Object.keys(statusRows) : []) },
    features: [syncDataLoaderFeature, hotkeysCoreFeature, selectionFeature],
  });
  return (
    <Tree
      tree={tree}
      label="Hand-back states"
      variant="sidebar"
      renderItem={(item) => {
        const status = statusRows[item.getId()] ?? null;
        return (
          <TreeItem
            item={item}
            isDimmed={status === "handed-back" || status === "handed-back-unsent"}
            linkProps={{ href: "#", onClick: (event) => event.preventDefault() }}
            leading={
              status === null ? null : waitingStatuses.has(status) ? (
                <TreeItemAction aria-label={`Mark ${item.getId()} as reviewed`} onClick={action}>
                  <TreeItemStatusIcon status={status} />
                </TreeItemAction>
              ) : (
                <TreeItemStatusIcon status={status} />
              )
            }
          />
        );
      }}
    />
  );
}

/** Row-start status: waiting states are pointer controls outside the link; others are icons; drafts keep the slot. */
export const StatusRows: Story = {
  render: () => <StatusRowsExample />,
  play: async ({ canvasElement, userEvent }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvasElement.querySelectorAll("[data-slot='tree-item-leading']")).toHaveLength(8));
    await expect(canvasElement.querySelectorAll("[data-slot='tree-item-status']")).toHaveLength(7);
    // A row whose status is a control lines up with, and is as tall as, a row whose status is a plain icon.
    const rows = canvas.getAllByRole("treeitem").map((item) => item.closest("[data-slot=tree-item]") ?? item);
    const boxes = rows.map((row) => ({
      labelLeft: row.querySelector(".truncate")!.getBoundingClientRect().left,
      height: row.getBoundingClientRect().height,
    }));
    await expect(new Set(boxes.map((box) => box.labelLeft)).size).toBe(1);
    await expect(new Set(boxes.map((box) => box.height)).size).toBe(1);
    const control = canvas.getByRole("button", { name: "Mark Pricing page copy as reviewed" });
    await expect(control).toHaveAttribute("tabindex", "-1");
    await userEvent.click(control);
    await expect(action).toHaveBeenCalled();
    await expect(canvas.queryByRole("button", { name: "Mark Interview 02 as reviewed" })).not.toBeInTheDocument();
  },
};
