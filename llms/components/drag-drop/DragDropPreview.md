# DragDropPreview

Story: @alexgorbatchev/shadcn/components/drag-drop/DragDropPreview
Source: src/components/stories/drag-drop/DragDropPreview.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/drag-drop/DragDropPreview.stories.tsx)

## Public imports

```tsx
import { DragDropPreview } from "@alexgorbatchev/shadcn";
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
