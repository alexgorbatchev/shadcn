# DataTable

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/DataTable
Source: src/components/stories/assistant-ui/elements/data-visualization/DataTable.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/DataTable.stories.tsx)

## Public imports

```tsx
import { DataTable } from "@alexgorbatchev/shadcn/assistant-ui/data-table";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  columns: readonly IDataTableColumn[];
  rows: readonly Readonly<Record<string, DataTableValue>>[];
  caption?: string;
  defaultSort?: IDataTableSort;
  emptyMessage?: string;
  locale?: string;
  onSortChange?: ((sort: IDataTableSort | null) => void);
  relativeTo?: number;
  rowKey?: string;
  sort?: IDataTableSort | null;
}
```

## Default component

```tsx
DataTable
```

## Default args

```tsx
{
    caption: "Project activity",
    rowKey: "id",
    columns: [
        { key: "name", label: "Name", priority: "primary" },
        { key: "count", label: "Count", format: { kind: "number", decimals: 0 } },
    ],
    rows: [
        { id: "b", name: "Bravo", count: 4 },
        { id: "a", name: "Alpha", count: 12 },
        { id: "c", name: "Charlie", count: null },
    ],
    onSortChange: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Sort

```tsx
{}
```

### Formats

```tsx
{
    args: {
        caption: "Formatted values",
        columns: [
            { key: "price", label: "Price", format: { kind: "currency", currency: "USD", decimals: 2 } },
            { key: "ratio", label: "Ratio", format: { kind: "percent", decimals: 0 } },
            { key: "change", label: "Change", format: { kind: "delta", unit: "ms", upIsGood: false } },
            { key: "enabled", label: "Enabled", format: { kind: "boolean", trueLabel: "On", falseLabel: "Off" } },
            { key: "status", label: "Status", format: { kind: "badge", tones: { Ready: "success" } } },
            { key: "tags", label: "Tags", format: { kind: "list", max: 1 } },
        ],
        rows: [{ price: 12.5, ratio: 0.25, change: -5, enabled: true, status: "Ready", tags: ["UI", "API"] }],
    }
}
```

### LinksAndDates

```tsx
{
    args: {
        relativeTo: Date.parse("2026-10-20T12:00:00Z"),
        columns: [
            { key: "name", label: "Documentation", format: { kind: "link", hrefKey: "url" } },
            { key: "date", label: "Date", format: { kind: "date", style: "relative" } },
        ],
        rows: [
            { name: "Guide", url: "https://example.com/guide", date: "2026-10-19T12:00:00Z" },
            { name: "Unsafe source", url: "javascript:alert(1)", date: "invalid" },
        ],
    }
}
```

### Mobile

```tsx
{
    decorators: [
        (Story) => (<div className="w-80 max-w-full">
        <Story />
      </div>),
    ]
}
```

### Empty

```tsx
{
    args: { rows: [], emptyMessage: "No activity yet" }
}
```

### NumericFallbacks

```tsx
{
    args: {
        caption: "Unexpected numeric input",
        columns: [
            { key: "number", label: "Number", format: { kind: "number", compact: true, unit: "kg" } },
            { key: "currency", label: "Currency", format: { kind: "currency", currency: "?" } },
            { key: "percent", label: "Percent", format: { kind: "percent", basis: "unit" } },
            { key: "delta", label: "Delta", format: { kind: "delta" } },
        ],
        rows: [
            { number: "unknown mass", currency: "pending invoice", percent: "pending ratio", delta: "pending change" },
            { number: 1200, currency: 20, percent: 25, delta: 0 },
            { number: 2, currency: 12, percent: 100, delta: 4 },
        ],
    }
}
```

### DefaultBooleanAndBadgeLabels

```tsx
{
    args: {
        columns: [
            { key: "enabled", label: "Enabled", format: { kind: "boolean" } },
            { key: "status", label: "Status", format: { kind: "badge", tones: { Failed: "danger", Caution: "warning" } } },
            { key: "tags", label: "Tags", format: { kind: "list" } },
        ],
        rows: [
            { enabled: true, status: "Failed", tags: ["One", "Two"] },
            { enabled: false, status: "Caution", tags: [] },
            { enabled: "Unknown", status: "Pending", tags: "Unclassified" },
        ],
    }
}
```

### LocalLinksAndCalendarDates

```tsx
{
    args: {
        locale: "en-US",
        columns: [
            { key: "link", label: "Link", format: { kind: "link" } },
            { key: "date", label: "Date", format: { kind: "date" } },
        ],
        rows: [
            { link: "/guide", date: "2024-02-29" },
            { link: 123, date: "2023-02-29" },
        ],
    }
}
```

### StableDefaultSort

```tsx
{
    args: {
        defaultSort: { key: "count", direction: "asc" },
        columns: [
            { key: "name", label: "Name", sortable: false, width: "50%", align: "start" },
            { key: "count", label: "Count" },
        ],
        rows: [
            { name: "First", count: 2 },
            { name: "Second", count: 2 },
            { name: "Missing", count: null },
        ],
    }
}
```

### ControlledSort

```tsx
{
    args: { sort: { key: "count", direction: "desc" } }
}
```

### EmptyMobile

```tsx
{
    decorators: [
        (Story) => (<div className="w-80 max-w-full">
        <Story />
      </div>),
    ],
    args: { rows: [] }
}
```

### SingleColumn

```tsx
{
    decorators: [
        (Story) => (<div className="w-80 max-w-full">
        <Story />
      </div>),
    ],
    args: { columns: [{ key: "name", label: "Name" }] }
}
```

### LiveRelativeDate

```tsx
{
    args: {
        caption: "",
        columns: [{ key: "date", label: "Updated", format: { kind: "date", style: "relative" } }],
        rows: [{ date: new Date().toISOString() }],
    }
}
```

### NoColumns

```tsx
{
    decorators: [
        (Story) => (<div className="w-80 max-w-full">
        <Story />
      </div>),
    ],
    args: { columns: [], rows: [{}] }
}
```
