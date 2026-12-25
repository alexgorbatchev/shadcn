# ChoiceTable

Story: @alexgorbatchev/shadcn/components/data-display/ChoiceTable
Source: src/components/stories/data-display/ChoiceTable.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/ChoiceTable.stories.tsx)

## Public imports

```tsx
import { ChoiceTable, type IChoiceTableColumn, type IChoiceTableRow, Badge, Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState, type ReactElement } from "react";
import { Undo2Icon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  columns: readonly IChoiceTableColumn[];
  label: string;
  // Chooses a row: ↑/↓, Home, End and a click.
  onValueChange: (id: string) => void;
  rows: readonly IChoiceTableRow[];
  // The chosen row's ID; no row is chosen while it is undefined or names no row.
  value: string | undefined;
  // Enter on the table confirms the chosen row; focus stays in the table.
  onConfirm?: ((id: string) => void);
  // The table's focusable element, so a page can move focus to it, such as when results arrive.
  ref?: Ref<HTMLDivElement>;
}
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
