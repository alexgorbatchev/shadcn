# DiffViewerStats

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerStats
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerStats.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerStats.stories.tsx)

## Public imports

```tsx
import { DiffViewerStats } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-stats";
```

## React example

```tsx
import { DiffViewerStats } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-stats";

export function Example() {
  return <DiffViewerStats additions={3} deletions={2} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  additions: number;
  deletions: number;
}
```

## Default component

```tsx
DiffViewerStats
```

## Default args

```tsx
{ additions: 3, deletions: 2 }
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
