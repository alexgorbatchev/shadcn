# BarList

Story: @alexgorbatchev/shadcn/components/data-display/BarList
Source: src/components/stories/data-display/BarList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/BarList.stories.tsx)

## Public imports

```tsx
import { BarList } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  items: readonly BarListItem[];
  label: string;
  density?: Density;
  // What a full bar stands for, such as the total when the values read as shares. The largest value by default.
  max?: number;
  onItemSelect?: ((item: BarListItem) => void);
  valueFormatter?: ((value: number) => string);
}
```

## Default component

```tsx
BarList
```

## Default args

```tsx
{ label: "Traffic sources", items, onItemSelect: fn() }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onItemSelect: undefined, valueFormatter: (value) => `${value} visits` }
}
```

### Shares

```tsx
{
    args: { max: 200, valueFormatter: (value) => `${value / 2}%` }
}
```

### Layout

```tsx
{
    args: { onItemSelect: undefined }
}
```

### Empty

```tsx
{
    args: { items: [] }
}
```
