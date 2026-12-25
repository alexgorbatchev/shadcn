# DataGridSelectCell

Story: @alexgorbatchev/shadcn/components/data-display/DataGridSelectCell
Source: src/components/stories/data-display/DataGridSelectCell.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/data-display/DataGridSelectCell.stories.tsx)

## Public imports

```tsx
import { DataGridSelectCell } from "@alexgorbatchev/shadcn/data-grid";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Names this row's selection control, such as "Select project Atlas".
  label: string;
  row: DataGridRow<T>;
  table: CoreTable<DataGridFeatures, T>;
  density?: Density;
  // Whether the checkbox takes a tab stop. Turn it off when the row itself is the keyboard target and selects with
  // its own keys, so each row costs one tab stop.
  focusable?: boolean;
}
```

## Default component

```tsx
DataGridSelectCell
```

## Default render

```tsx
() => <SelectionControls />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### DataGridSelectCell

```tsx
{}
```

### OutsideTabOrder

```tsx
{
    render: () => <SelectionControls focusable={false}/>
}
```
