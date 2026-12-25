# SelectionAction

Story: @alexgorbatchev/shadcn/components/actions/SelectionAction
Source: src/components/stories/actions/SelectionAction.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/actions/SelectionAction.stories.tsx)

## Public imports

```tsx
import { Button, SelectionAction } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import { MessageSquarePlusIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // The block where the action should appear in keyboard navigation order.
  anchor: Element;
  children: ReactNode;
  // Mark the host so applications can exclude it from text extraction.
  attributes?: Readonly<Record<`data-${string}`, string>>;
  // Append to the anchor when it is the surrounding content container.
  isInsideAnchor?: boolean;
}
```

## Default component

```tsx
SelectionAction
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### FollowsSelectionInTallBlock

```tsx
{
    render: () => <SelectionExample />
}
```

### StaysNearShortSelection

```tsx
{
    render: () => <SelectionExample width="w-[min(65vw,28rem)]"/>
}
```
