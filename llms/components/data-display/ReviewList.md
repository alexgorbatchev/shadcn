# ReviewList

Story: @alexgorbatchev/shadcn/components/data-display/ReviewList
Source: src/components/stories/data-display/ReviewList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ReviewList.stories.tsx)

## Public imports

```tsx
import { ReviewList, type IReviewListRow, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { InfoIcon, PlayIcon, SquareIcon } from "lucide-react";
import { useState, type ReactElement } from "react";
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
