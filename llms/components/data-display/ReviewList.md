# ReviewList

Story: @alexgorbatchev/shadcn/components/data-display/ReviewList
Source: src/components/stories/data-display/ReviewList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/ReviewList.stories.tsx)

## Public imports

```tsx
import { ReviewList, type IReviewListRow, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { InfoIcon, PlayIcon, SquareIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  // Sets the inclusion of these rows; a range or Mod+A changes several at once.
  onIncludedChange: (ids: readonly string[], isIncluded: boolean) => void;
  rows: readonly IReviewListRow[];
  // Holds inclusion changes and describes why, while keeping the list navigable.
  disabledReason?: string;
  // Shows or hides a row's children: Enter on the row or its disclosure. The consumer drops hidden rows.
  onExpandedChange?: ((id: string, isExpanded: boolean) => void);
}
```

## Default component

```tsx
ReviewList
```

## Default args

```tsx
{ label: "Tracks", rows: [], onIncludedChange: () => undefined }
```

## Default render

```tsx
() => <ReviewListExample />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### PointerGestures

```tsx
{}
```

### Comfortable

```tsx
{
    globals: { density: "comfortable" }
}
```

### Compact

```tsx
{
    globals: { density: "compact" }
}
```

### KeyboardGestures

```tsx
{}
```

### HeldTicks

```tsx
{
    render: () => <ReviewListExample canHold/>
}
```

### TreeGestures

```tsx
{
    render: () => <TreeReviewListExample />
}
```
