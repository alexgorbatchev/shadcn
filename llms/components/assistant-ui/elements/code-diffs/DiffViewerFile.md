# DiffViewerFile

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerFile
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerFile.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerFile.stories.tsx)

## Public imports

```tsx
import { DiffViewerFile } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-file";
```

## React example

```tsx
import { DiffViewerFile } from "@alexgorbatchev/shadcn/assistant-ui/diff-viewer-file";

export function Example() {
  return (
    <DiffViewerFile role="group" aria-label="Changed file">
      review.ts
    </DiffViewerFile>
  );
}
```

## Default component

```tsx
DiffViewerFile
```

## Default args

```tsx
{ role: "group", "aria-label": "Changed file", children: "review.ts" }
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
