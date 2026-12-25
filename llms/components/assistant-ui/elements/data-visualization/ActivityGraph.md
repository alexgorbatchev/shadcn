# ActivityGraph

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ActivityGraph
Source: src/components/stories/assistant-ui/elements/data-visualization/ActivityGraph.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/data-visualization/ActivityGraph.stories.tsx)

## Public imports

```tsx
import { ActivityGraph } from "@alexgorbatchev/shadcn/assistant-ui/activity-graph";
```

## React example

```tsx
import { ActivityGraph } from "@alexgorbatchev/shadcn/assistant-ui/activity-graph";

export function Example() {
  return (
    <ActivityGraph
      title="Agent activity"
      total="6 tasks"
      start="2026-10-01"
      end="2026-10-20"
      data={[
        { date: "2026-10-12", count: 4 },
        { date: "2026-10-13", count: 2 },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  data: readonly DataPoint[];
  end: string | Date;
  start: string | Date;
  title: string;
  total: string;
}
```

## Default component

```tsx
ActivityGraph
```

## Default args

```tsx
{
    title: "Agent activity",
    total: "6 tasks",
    start: "2026-10-01",
    end: "2026-10-20",
    data: [
        { date: "2026-10-12", count: 4 },
        { date: "2026-10-13", count: 2 },
    ],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Active

```tsx
{}
```

### Empty

```tsx
{
    args: { data: [], total: "0 tasks" }
}
```
