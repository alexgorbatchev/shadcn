# ChoiceTable

Story: @alexgorbatchev/shadcn/components/data-display/ChoiceTable
Source: src/components/stories/data-display/ChoiceTable.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/ChoiceTable.stories.tsx)

## Public imports

```tsx
import { ChoiceTable, type IChoiceTableColumn, type IChoiceTableRow, Badge, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
import { Undo2Icon } from "lucide-react";
```

## Default component

```tsx
ChoiceTable
```

## Default args

```tsx
{ label: "Sources", columns: [], rows: [], value: undefined, onValueChange: () => undefined }
```

## Default render

```tsx
() => <ChoiceTableExample />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### KeyboardChoice

```tsx
{}
```

### PointerChoice

```tsx
{}
```

### NothingChosen

```tsx
{
    render: () => <EmptyChoiceTable />
}
```
