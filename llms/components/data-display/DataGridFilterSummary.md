# DataGridFilterSummary

Story: @alexgorbatchev/shadcn/components/data-display/DataGridFilterSummary
Source: src/components/stories/data-display/DataGridFilterSummary.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/data-display/DataGridFilterSummary.stories.tsx)

## Public imports

```tsx
import { DataGridFilterSummary } from "@alexgorbatchev/shadcn/data-grid";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  table: CoreTable<DataGridFeatures, T>;
  // Disables the filters of the columns it names, showing each reason beside its controls.
  disabledReasons?: Readonly<Partial<Record<string, string>>>;
  // Names the control; each control documents its default.
  label?: string;
  // Reports the popover opening and closing, so callers can compute costly choices only while it is open.
  onOpenChange?: ((open: boolean) => void);
  // Replaces the choices of the options filters it names; other filters keep their column's `meta.filter.options`.
  options?: Readonly<Record<string, readonly ILabelValue[]>>;
}
```

## Default render

```tsx
() => (<FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[
        { id: "tempo", value: [128, 120] },
        { id: "year", value: [2000, null] },
        { id: "tags", value: ["Vocal"] },
        { id: "room", value: ["Studio B"] },
    ]}/>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### OpenEndedRange

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "tempo", value: [null, 126] }]}/>)
}
```
