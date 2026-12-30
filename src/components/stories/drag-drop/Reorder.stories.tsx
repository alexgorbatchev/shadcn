import type { Meta, StoryObj } from "storybook-react-rsbuild";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState, type ReactElement } from "react";
import type { IReorderListEntry, IReorderMove } from "../../../drag-drop/types";
import { Heading } from "../../Heading";
import { Item, ItemActions, ItemContent, ItemGroup, ItemTitle } from "../../Item";
import { Reorder } from "../../Reorder";
import { ReorderHandle } from "../../ReorderHandle";
import { ReorderItem } from "../../ReorderItem";
import { ReorderList } from "../../ReorderList";
import { Stack } from "../../Stack";
import { Text } from "../../Text";

const initialLists: readonly IReorderListEntry[] = [
  {
    id: "today",
    label: "Today",
    items: [
      { id: "draft", label: "Write the draft" },
      { id: "review", label: "Review the figures" },
      { id: "send", label: "Send it out" },
    ],
  },
  { id: "later", label: "Later", items: [{ id: "archive", label: "Archive the files" }] },
  { id: "someday", label: "Someday", items: [] },
];

function applyMove(lists: readonly IReorderListEntry[], move: IReorderMove): IReorderListEntry[] {
  const moved = lists.flatMap((list) => list.items).find((item) => item.id === move.itemId);
  return lists.map((list) => {
    const items = list.items.filter((item) => item.id !== move.itemId);
    return { ...list, items: moved && list.id === move.listId ? items.toSpliced(move.position, 0, moved) : items };
  });
}

function Example({ disabled }: { disabled?: boolean }): ReactElement {
  const [lists, setLists] = useState(initialLists);
  return (
    <Reorder lists={lists} disabled={disabled} onMove={(move) => setLists((current) => applyMove(current, move))}>
      <Stack gap="section">
        {lists.map((list) => (
          <ReorderList key={list.id} listId={list.id} render={<section aria-label={list.label} />}>
            <Stack gap="panel">
              <Heading level={2} size="base">
                {list.label}
              </Heading>
              {list.items.length === 0 ? (
                <Text size="sm" tone="muted">
                  Drag something here to set it aside.
                </Text>
              ) : (
                <ItemGroup aria-label={list.label}>
                  {list.items.map((item) => (
                    <ReorderItem
                      key={item.id}
                      itemId={item.id}
                      render={<Item role="listitem" variant="outline" size="sm" />}
                    >
                      <ItemContent>
                        <ItemTitle>{item.label}</ItemTitle>
                      </ItemContent>
                      <ItemActions>
                        <ReorderHandle itemId={item.id} />
                      </ItemActions>
                    </ReorderItem>
                  ))}
                </ItemGroup>
              )}
            </Stack>
          </ReorderList>
        ))}
      </Stack>
    </Reorder>
  );
}

const meta: Meta<typeof Reorder> = {
  title: "@alexgorbatchev/shadcn/components/drag-drop/Reorder",
  component: Reorder,
  tags: ["autodocs", "test"],
  parameters: {
    docs: {
      description: {
        component:
          "Reorder puts the items of one or more vertical lists in order by dragging a handle with a mouse or a finger, or by keys on it: Space picks an item up, the up and down arrows choose its place and run on into the next list, Space drops it, and Escape puts it back. Pass the `lists` as they are and show the new order as soon as `onMove` is called; go back to the old lists if saving fails. Wrap each list, with its heading and empty state, in a `ReorderList`, each item in a `ReorderItem`, and put a `ReorderHandle` inside the item. A `Timeline` inside a `ReorderList` does the last two itself for events whose ids are in `lists`. `disabled` keeps the handles but refuses moves; leave an item out of `lists` to take its handle away. Also offer the moves without dragging, such as Move up in an item's menu.",
      },
    },
  },
};
export default meta;
type Story = StoryObj<typeof Reorder>;

const Default: Story = {
  render: () => <Example />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByRole("status", { name: "Reorder status" });
    canvas.getByRole("button", { name: "Reorder Write the draft" }).focus();

    await userEvent.keyboard(" ");
    await expect(status).toHaveTextContent("Picked up Write the draft, position 1 of 3 in Today.");
    await userEvent.keyboard("{ArrowDown}");
    await expect(status).toHaveTextContent("Write the draft, position 2 of 3 in Today.");
    await userEvent.keyboard("{ArrowDown}{ArrowDown}{ArrowDown} ");
    await expect(status).toHaveTextContent("Moved Write the draft to position 2 of 2 in Later.");

    const later = within(canvas.getByRole("region", { name: "Later" }));
    await expect(later.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Archive the files",
      "Write the draft",
    ]);
    // The handle keeps focus in its new place, so the next move starts where the last one ended.
    await waitFor(() => expect(later.getByRole("button", { name: "Reorder Write the draft" })).toHaveFocus());

    await userEvent.keyboard(" {ArrowUp}{Escape}");
    await expect(status).toHaveTextContent("Cancelled. Write the draft stayed where it was.");
    await expect(later.getAllByRole("listitem")).toHaveLength(2);
  },
};
export { Default as Reorder };

export const Disabled: Story = {
  render: () => <Example disabled />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handle = canvas.getByRole("button", { name: "Reorder Write the draft" });
    await expect(handle).toHaveAttribute("aria-disabled", "true");
    await expect(handle).toHaveAttribute("draggable", "false");
    handle.focus();
    await userEvent.keyboard(" {ArrowDown} ");
    await expect(canvas.getByRole("status", { name: "Reorder status" })).toHaveTextContent("");
    await expect(within(canvas.getByRole("region", { name: "Today" })).getAllByRole("listitem")[0]).toHaveTextContent(
      "Write the draft",
    );
  },
};
