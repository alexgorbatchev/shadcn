# DragDropProvider

Story: @alexgorbatchev/shadcn/components/drag-drop/DragDropProvider
Source: src/components/stories/drag-drop/DragDropProvider.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/drag-drop/DragDropProvider.stories.tsx)

## Public imports

```tsx
import { DragDropProvider, DragSource, DropTarget, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { GripVerticalIcon, MoveIcon, SquareDashedMousePointerIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Whether the provider's own status says how many items are being dragged, or a drop target's announcement while an
  // item is over it. Turn it off where the app speaks through
  // its own live regions only, and announce the drag's outcome there instead.
  announce?: boolean;
  maxPreviewItems?: number;
}
```

## Default component

```tsx
DragDropProvider
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### DragDropProvider

```tsx
{
    render: () => <Example />
}
```
