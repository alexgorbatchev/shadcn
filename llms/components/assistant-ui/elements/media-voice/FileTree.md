# FileTree

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/FileTree
Source: src/components/stories/assistant-ui/elements/media-voice/FileTree.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/media-voice/FileTree.stories.tsx)

## Public imports

```tsx
import { FileTree } from "@alexgorbatchev/shadcn/assistant-ui/file-tree";
```

## React example

```tsx
import { FileTree } from "@alexgorbatchev/shadcn/assistant-ui/file-tree";

export function Example() {
  return (
    <FileTree
      nodes={[
        { path: "src", name: "src", depth: 0, kind: "folder" },
        {
          path: "src/client.ts",
          name: "client.ts",
          depth: 1,
          kind: "file",
          additions: 12,
          deletions: 3,
        },
        {
          path: "src/server.ts",
          name: "server.ts",
          depth: 1,
          kind: "file",
          additions: 4,
        },
      ]}
      visibleCount={3}
      totalAdditions={16}
      totalDeletions={3}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  nodes: readonly IFileTreeNode[];
  totalAdditions: number;
  totalDeletions: number;
  visibleCount: number;
}
```

## Default component

```tsx
FileTree
```

## Default args

```tsx
{
    nodes: [
        { path: "src", name: "src", depth: 0, kind: "folder" },
        { path: "src/client.ts", name: "client.ts", depth: 1, kind: "file", additions: 12, deletions: 3 },
        { path: "src/server.ts", name: "server.ts", depth: 1, kind: "file", additions: 4 },
    ],
    visibleCount: 3,
    totalAdditions: 16,
    totalDeletions: 3,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Changes

```tsx
{}
```

### Partial

```tsx
{
    args: { visibleCount: 2 }
}
```

### Empty

```tsx
{
    args: { nodes: [], visibleCount: 0, totalAdditions: 0, totalDeletions: 0 }
}
```
