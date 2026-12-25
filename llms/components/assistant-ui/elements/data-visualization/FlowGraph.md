# FlowGraph

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/FlowGraph
Source: src/components/stories/assistant-ui/elements/data-visualization/FlowGraph.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/data-visualization/FlowGraph.stories.tsx)

## Public imports

```tsx
import { FlowGraph } from "@alexgorbatchev/shadcn/assistant-ui/flow-graph";
```

## React example

```tsx
import { FlowGraph } from "@alexgorbatchev/shadcn/assistant-ui/flow-graph";

export function Example() {
  return (
    <FlowGraph
      nodes={[
        { id: "read", label: "Read", column: 0, row: 0, state: "done" },
        { id: "build", label: "Build", column: 1, row: 0, state: "active" },
        { id: "verify", label: "Verify", column: 2, row: 0, state: "pending" },
      ]}
      edges={[
        { from: "read", to: "build" },
        { from: "build", to: "verify" },
      ]}
      visibleCount={3}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  edges: readonly IFlowEdge[];
  nodes: readonly IFlowNode[];
  visibleCount: number;
}
```

## Default component

```tsx
FlowGraph
```

## Default args

```tsx
{
    nodes: [
        { id: "read", label: "Read", column: 0, row: 0, state: "done" },
        { id: "build", label: "Build", column: 1, row: 0, state: "active" },
        { id: "verify", label: "Verify", column: 2, row: 0, state: "pending" },
    ],
    edges: [
        { from: "read", to: "build" },
        { from: "build", to: "verify" },
    ],
    visibleCount: 3,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Workflow

```tsx
{}
```

### Partial

```tsx
{
    args: { visibleCount: 1 }
}
```

### Empty

```tsx
{
    args: { nodes: [], edges: [], visibleCount: 0 }
}
```
