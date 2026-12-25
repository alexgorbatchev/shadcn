# DiffViewerFileContent

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerFileContent
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerFileContent.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerFileContent.stories.tsx)

## Public imports

```tsx
import { computeDiff } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
DiffViewerFileContent
```

## Default args

```tsx
{
    file,
    splitLinePairs: pairLinesForSplit(file.lines),
    viewMode: "unified",
    showLineNumbers: true,
    showIcon: true,
    showStats: true,
    copyable: false,
    maxCollapsedLines: 1,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Collapsed

```tsx
{}
```

### Split

```tsx
{
    args: { viewMode: "split", maxCollapsedLines: undefined }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" }
}
```
