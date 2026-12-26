# DataGrid

Story: @alexgorbatchev/shadcn/components/data-display/DataGrid
Source: src/components/stories/data-display/DataGrid.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DataGrid.stories.tsx)

## Public imports

```tsx
import { DataGrid, DataGridColumnHeader, DataGridFilter, DataGridSelectHeader, DataGridSelectCell, dataGridFeatures } from "@alexgorbatchev/shadcn/data-grid";
import { Button } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { Columns3Icon } from "lucide-react";
import { createColumnHelper, useTable } from "@tanstack/react-table";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  table: DataGridTable<T>;
  density?: Density;
  empty?: ReactNode;
  loading?: boolean;
  pagination?: boolean;
  toolbar?: ReactNode;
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

### NarrowPagination

```tsx
{
    render: () => (<div className="w-full max-w-[240px]">
      <Example />
    </div>)
}
```

### Loading

```tsx
{
    render: () => <Example loading/>
}
```

### WithoutPagination

```tsx
{
    render: () => <Example pagination={false}/>
}
```

### SortableHeaderMatchesPlainHeader

```tsx
{
    render: () => <Example pagination={false}/>
}
```

### FilteredSelection

```tsx
{
    render: () => <Example restricted/>
}
```

### CombinedSortHeader

```tsx
{
    render: () => <CombinedSortExample />
}
```
