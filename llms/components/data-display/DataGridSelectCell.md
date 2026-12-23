# DataGridSelectCell

Story: @alexgorbatchev/shadcn/components/data-display/DataGridSelectCell
Source: src/components/stories/data-display/DataGridSelectCell.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/DataGridSelectCell.stories.tsx)

## Public imports

```tsx
import { DataGridSelectCell } from "@alexgorbatchev/shadcn/data-grid";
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

### OutsideTabOrder

```tsx
{
    render: () => <SelectionControls focusable={false}/>
}
```
