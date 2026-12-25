# DataGridSelectHeader

Story: @alexgorbatchev/shadcn/components/data-display/DataGridSelectHeader
Source: src/components/stories/data-display/DataGridSelectHeader.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/DataGridSelectHeader.stories.tsx)

## Public imports

```tsx
import { DataGridSelectHeader } from "@alexgorbatchev/shadcn/data-grid";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  table: CoreTable<DataGridFeatures, T>;
  density?: Density;
  // Names the control; each control documents its default.
  label?: string;
}
```

## Default component

```tsx
DataGridSelectHeader
```

## Default render

```tsx
() => <SelectionControls selectChildren={false}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### DataGridSelectHeader

```tsx
{}
```

### ChangedRows

```tsx
{
    render: () => <SelectionControls />
}
```
