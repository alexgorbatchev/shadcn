# DiffViewerFileBadge

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerFileBadge
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerFileBadge.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerFileBadge.stories.tsx)

## Public imports

```tsx
import { DiffViewerFileBadge } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-file-badge";
```

## React example

```tsx
import { DiffViewerFileBadge } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-file-badge";

export function Example() {
  return <DiffViewerFileBadge filename="review.tsx" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Any CSS color as the fill, for a category that owns its color, such as a transit line; it replaces the look of
  // `variant`. The text turns black or white, whichever reads better on it. A status takes a `variant` instead.
  color?: string;
  density?: Density;
  filename?: string;
  // Semantic accent tone for subtle status tags such as `variant="outline"`.
  tone?: "default" | "warning";
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
  // Allow long labels to wrap onto multiple lines within the available width.
  wrap?: boolean;
}
```

## Default component

```tsx
DiffViewerFileBadge
```

## Default args

```tsx
{ filename: "review.tsx" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### CompactDark

```tsx
{
    globals: { theme: "dark", density: "compact" }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" }
}
```
