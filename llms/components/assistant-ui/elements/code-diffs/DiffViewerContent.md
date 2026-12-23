# DiffViewerContent

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/DiffViewerContent
Source: src/components/stories/assistant-ui/elements/code-diffs/DiffViewerContent.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/DiffViewerContent.stories.tsx)

## Public imports

```tsx
import { DiffViewerContent } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
DiffViewerContent
```

## Default args

```tsx
{ role: "region", "aria-label": "Diff contents", children: "line one\nline two" }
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
