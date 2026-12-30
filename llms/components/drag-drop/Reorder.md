# Reorder

Reorder puts the items of one or more vertical lists in order by dragging a handle with a mouse or a finger, or by keys on it: Space picks an item up, the up and down arrows choose its place and run on into the next list, Space drops it, and Escape puts it back. Pass the `lists` as they are and show the new order as soon as `onMove` is called; go back to the old lists if saving fails. Wrap each list, with its heading and empty state, in a `ReorderList`, each item in a `ReorderItem`, and put a `ReorderHandle` inside the item. A `Timeline` inside a `ReorderList` does the last two itself for events whose ids are in `lists`. `disabled` keeps the handles but refuses moves; leave an item out of `lists` to take its handle away. Also offer the moves without dragging, such as Move up in an item's menu.

Story: @alexgorbatchev/shadcn/components/drag-drop/Reorder
Source: src/components/stories/drag-drop/Reorder.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/drag-drop/Reorder.stories.tsx)

## Public imports

```tsx
import { type IReorderListEntry, type IReorderMove, Heading, Item, ItemActions, ItemContent, ItemGroup, ItemTitle, Reorder, ReorderHandle, ReorderItem, ReorderList, Stack, Text } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  // The lists in the order they appear, each with its items in order. An item in no list has no handle.
  lists: readonly IReorderListEntry[];
  // Called once per finished move. Show the new order at once, by passing the reordered `lists`, and go back to the old
  // ones if saving fails. A drop where the item already was is no move.
  onMove: (move: IReorderMove) => void;
  analytics?: false | IAnalyticsOptions;
  // Keeps the handles in place but refuses new moves, such as while the last one is being saved.
  disabled?: boolean;
}
```

## Default component

```tsx
Reorder
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Reorder

```tsx
{
    render: () => <Example />
}
```

### Disabled

```tsx
{
    render: () => <Example disabled/>
}
```
