# Chart

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/Chart
Source: src/components/stories/assistant-ui/elements/data-visualization/Chart.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/Chart.stories.tsx)

## Public imports

```tsx
import { Chart } from "@alexgorbatchev/shadcn/assistant-ui/chart";
```

## React example

```tsx
import { Chart } from "@alexgorbatchev/shadcn/assistant-ui/chart";

export function Example() {
  return (
    <Chart
      label="Requests"
      value="132"
      delta="+12%"
      points={[12, 18, 9, 32, 25, 40]}
      visibleCount={6}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  points: readonly number[];
  value: string;
  visibleCount: number;
  delta?: string;
  trend?: "up" | "down" | "flat";
  upIsGood?: boolean;
  variant?: ChartVariant;
}
```

## Default component

```tsx
Chart
```

## Default args

```tsx
{ label: "Requests", value: "132", delta: "+12%", points: [12, 18, 9, 32, 25, 40], visibleCount: 6 }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Area

```tsx
{}
```

### Line

```tsx
{
    args: { variant: "line", delta: "−4%", upIsGood: false }
}
```

### Bars

```tsx
{
    args: { variant: "bars", trend: "flat", points: [12, 18, 9], visibleCount: 3 }
}
```

### AllBars

```tsx
{
    args: { variant: "bars" }
}
```

### FirstBar

```tsx
{
    args: { variant: "bars", visibleCount: 1 }
}
```

### Empty

```tsx
{
    args: { points: [], visibleCount: 0, value: "0", delta: undefined }
}
```
