# TreeDiagram

Story: @alexgorbatchev/shadcn/components/data-display/TreeDiagram
Source: src/components/stories/data-display/TreeDiagram.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/data-display/TreeDiagram.stories.tsx)

## Public imports

```tsx
import { TreeDiagram, type ITreeDiagramNode } from "@alexgorbatchev/shadcn";
```

## Supporting imports

```tsx
import { PencilIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Names the tree.
  label: string;
  nodes: readonly ITreeDiagramNode[];
}
```

## Default component

```tsx
TreeDiagram
```

## Default args

```tsx
{ label: "Decisions", nodes: NODES }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Narrow

```tsx
{}
```

### ThreeLevels

```tsx
{
    args: {
        nodes: [answered("a", "First", "Done", [waiting("b", "Second", [later("c", "Third"), later("d", "Fourth")])])],
    }
}
```

### Deep

```tsx
{
    args: {
        nodes: [
            answered("a", "First", "Done", [
                waiting("b", "Second", [later("c", "Third", [later("d", "Fourth", [later("e", "Fifth")])])]),
            ]),
        ],
    }
}
```
