# DragDropPreview

Story: @alexgorbatchev/shadcn/components/drag-drop/DragDropPreview
Source: src/components/stories/drag-drop/DragDropPreview.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/drag-drop/DragDropPreview.stories.tsx)

## Public imports

```tsx
import { DragDropPreview } from "@alexgorbatchev/shadcn";
```

## React example

```tsx
import { DragDropPreview } from "@alexgorbatchev/shadcn";

export function Example() {
  return <DragDropPreview labels={["First light"]} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  labels: readonly string[];
  maxItems?: number;
}
```

## Default component

```tsx
DragDropPreview
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Single

```tsx
{
    args: { labels: ["First light"] }
}
```

### Overflow

```tsx
{
    args: { labels: Array.from({ length: 5000 }, (_, index) => `Track ${index + 1}`) }
}
```

### CustomLimit

```tsx
{
    args: { labels: ["One", "Two", "Three"], maxItems: 1 }
}
```
