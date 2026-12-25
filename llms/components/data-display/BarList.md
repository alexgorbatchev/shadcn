# BarList

Story: @alexgorbatchev/shadcn/components/data-display/BarList
Source: src/components/stories/data-display/BarList.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/BarList.stories.tsx)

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
