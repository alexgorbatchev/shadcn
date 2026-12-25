# CodeDiff

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/code-diffs/CodeDiff
Source: src/components/stories/assistant-ui/elements/code-diffs/CodeDiff.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/code-diffs/CodeDiff.stories.tsx)

## Public imports

```tsx
import { CodeDiff } from "@alexgorbatchev/shadcn/assistant-ui/code-diff";
```

## Supporting imports

```tsx
import Color from "colorjs.io";
```

## React example

```tsx
import { CodeDiff } from "@alexgorbatchev/shadcn/assistant-ui/code-diff";

export function Example() {
  return (
    <CodeDiff
      filename="client.ts"
      additions={1}
      deletions={1}
      cycle={0}
      lines={[
        { kind: "context", text: "function connect() {" },
        { kind: "removed", text: "  return oldClient();" },
        { kind: "added", text: "  return newClient();" },
        { kind: "context", text: "}" },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  additions: number;
  cycle: number;
  deletions: number;
  filename: string;
  lines: readonly IDiffLine[];
}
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
