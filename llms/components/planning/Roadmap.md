# Roadmap

Story: @alexgorbatchev/shadcn/components/planning/Roadmap
Source: src/components/stories/planning/Roadmap.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/planning/Roadmap.stories.tsx)

## Public imports

```tsx
import { Roadmap, type RoadmapItem } from "@alexgorbatchev/shadcn/gantt";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  columns: readonly KanbanColumn[];
  items: readonly T[];
  label: string;
  onItemsChange: (items: T[]) => void;
  onItemSelect: (item: T) => void;
  startDate: Date;
  days?: number;
  density?: Density;
  timeZone?: string;
}
```

## Default render

```tsx
() => <Example />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```
