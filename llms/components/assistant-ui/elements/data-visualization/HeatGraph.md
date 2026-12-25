# HeatGraph

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/HeatGraph
Source: src/components/stories/assistant-ui/elements/data-visualization/HeatGraph.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/data-visualization/HeatGraph.stories.tsx)

## Public imports

```tsx
import { HeatGraph } from "@alexgorbatchev/shadcn/assistant-ui/heat-graph";
```

## React example

```tsx
import { HeatGraph } from "@alexgorbatchev/shadcn/assistant-ui/heat-graph";

export function Example() {
  return (
    <HeatGraph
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
  density?: Density;
  end?: string | Date;
  showMonths?: boolean;
  start?: string | Date;
}
```

## Default component

```tsx
HeatGraph
```

## Default args

```tsx
{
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

### Contributions

```tsx
{}
```

### Compact

```tsx
{
    args: { density: "compact", showMonths: false }
}
```

### Empty

```tsx
{
    args: { data: [] }
}
```
