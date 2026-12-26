# DataGridColumnOptions

Story: @alexgorbatchev/shadcn/components/data-display/DataGridColumnOptions
Source: src/components/stories/data-display/DataGridColumnOptions.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DataGridColumnOptions.stories.tsx)

## Public imports

```tsx
import { DataGridColumnOptions } from "@alexgorbatchev/shadcn/data-grid";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  table: CoreTable<DataGridFeatures, T>;
  // Names of enabled columns temporarily hidden by the fitted grid.
  hiddenLabels?: readonly string[];
  // Names the control; each control documents its default.
  label?: string;
  // Opens the options in a popover beside the trigger (the default) or in a side sheet, whose list scrolls on its own,
  // for tables with more columns than a popover holds.
  presentation?: "popover" | "sheet";
}
```

## Default render

```tsx
() => <VirtualDataGridExample files={fixture_gridFiles}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### FittedColumns

```tsx
{
    render: () => (<VirtualDataGridExample files={fixture_gridFiles} width={420} responsive fitColumns preferredFillSize={240} showFittedColumnsInPicker/>)
}
```

### SheetPresentation

```tsx
{
    render: () => <VirtualDataGridExample files={fixture_gridFiles} columnOptionsPresentation="sheet"/>
}
```
