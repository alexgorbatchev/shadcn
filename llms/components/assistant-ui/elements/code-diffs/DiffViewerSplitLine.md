# DiffViewerSplitLine

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerSplitLine
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerSplitLine.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerSplitLine.stories.tsx)

## Public imports

```tsx
import { DiffViewerSplitLine } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
DiffViewerSplitLine
```

## Default args

```tsx
{
    pair: {
        left: { type: "del", content: "old call()", oldLineNumber: 4 },
        right: { type: "add", content: "new call()", newLineNumber: 5 },
    },
}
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
