# SelectionAction

Story: Actions/SelectionAction
Source: src/components/stories/actions/SelectionAction.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/actions/SelectionAction.stories.tsx)

## Public imports

```tsx
import { Button, SelectionAction } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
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
