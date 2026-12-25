# DataGridFilters

Story: @alexgorbatchev/shadcn/components/data-display/DataGridFilters
Source: src/components/stories/data-display/DataGridFilters.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/DataGridFilters.stories.tsx)

## Public imports

```tsx
import { DataGridFilters } from "@alexgorbatchev/shadcn/data-grid";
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
() => <FilteredDataGridExample recordings={fixture_gridRecordings}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### CombinedWithSearch

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "tags", value: ["Vocal"] }]}/>)
}
```

### SavedValueWithoutOption

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} initialFilters={[{ id: "genre", value: ["Polka"] }]}/>)
}
```

### RuntimeOptions

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} options={{
            genre: [
                { label: "Deep house", value: "House" },
                { label: "Peak-time techno", value: "Techno" },
            ],
        }}/>)
}
```

### PresetsAndDisabledFilters

```tsx
{
    render: () => (<FilteredDataGridExample recordings={fixture_gridRecordings} disabledReasons={{ genre: "Genres load after the library is read." }}/>)
}
```
