# CodeDiff

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/CodeDiff
Source: src/components/stories/assistant-ui/elements/code-diffs/CodeDiff.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/code-diffs/CodeDiff.stories.tsx)

## Public imports

```tsx
import { CodeDiff } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Supporting imports

```tsx
import Color from "colorjs.io";
```

## Default component

```tsx
CodeDiff
```

## Default args

```tsx
{
    filename: "client.ts",
    additions: 1,
    deletions: 1,
    cycle: 0,
    lines: [
        { kind: "context", text: "function connect() {" },
        { kind: "removed", text: "  return oldClient();" },
        { kind: "added", text: "  return newClient();" },
        { kind: "context", text: "}" },
    ],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Changes

```tsx
{}
```

### Empty

```tsx
{
    args: { lines: [], additions: 0, deletions: 0 }
}
```

### CompactLight

```tsx
{
    globals: { theme: "light", density: "compact" }
}
```
