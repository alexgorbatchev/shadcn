# FilterBar

Story: @alexgorbatchev/shadcn/components/forms/FilterBar
Source: src/components/stories/forms/FilterBar.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/forms/FilterBar.stories.tsx)

## Public imports

```tsx
import { FilterBar } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  filters: readonly FilterDefinition[];
  label: string;
  onSearchChange: (value: string) => void;
  onValueChange: (value: Record<string, string>) => void;
  search: string;
  value: Record<string, string>;
  density?: Density;
  disabled?: boolean;
  // Hint shown in the empty search field. Defaults to the label, such as "Search plans…" for "Plans".
  searchPlaceholder?: string;
}
```

## Default render

```tsx
() => <Example />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### SearchHint

```tsx
{
    render: () => <Example searchPlaceholder="Project or client name"/>
}
```
