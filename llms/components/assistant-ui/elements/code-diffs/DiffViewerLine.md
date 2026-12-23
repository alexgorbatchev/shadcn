# DiffViewerLine

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerLine
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerLine.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerLine.stories.tsx)

## Public imports

```tsx
import { DiffViewerLine } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
DiffViewerLine
```

## Default args

```tsx
{ line: { type: "add", content: "added call()", newLineNumber: 7 } }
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
