# TraceWaterfall

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/TraceWaterfall
Source: src/components/stories/assistant-ui/elements/data-visualization/TraceWaterfall.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/data-visualization/TraceWaterfall.stories.tsx)

## Public imports

```tsx
import { TraceWaterfall } from "@alexgorbatchev/shadcn/assistant-ui/trace-waterfall";
```

## React example

```tsx
import { TraceWaterfall } from "@alexgorbatchev/shadcn/assistant-ui/trace-waterfall";

export function Example() {
  return (
    <TraceWaterfall
      spans={[
        {
          id: "one",
          name: "Read source",
          depth: 0,
          startMs: 0,
          durationMs: 100,
          status: "completed",
        },
      ]}
      totalMs={200}
      visibleCount={1}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  spans: readonly ITraceSpan[];
  totalMs: number;
  visibleCount: number;
}
```

## Default component

```tsx
TraceWaterfall
```

## Default render

```tsx
(args) => <TraceWaterfall {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        spans: [{ id: "one", name: "Read source", depth: 0, startMs: 0, durationMs: 100, status: "completed" }],
        totalMs: 200,
        visibleCount: 1,
    }
}
```

### FailedSpan

```tsx
{
    args: {
        ...Default.args,
        spans: [{ id: "one", name: "Read source", depth: 0, startMs: 0, durationMs: 100, status: "failed" }],
    }
}
```

### RunningSpan

```tsx
{
    args: {
        ...Default.args,
        spans: [{ id: "one", name: "Read source", depth: 1, startMs: 10, durationMs: 100, status: "running" }],
    }
}
```

### LightTheme

```tsx
{
    args: {
        spans: [{ id: "one", name: "Read source", depth: 0, startMs: 0, durationMs: 100, status: "completed" }],
        totalMs: 200,
        visibleCount: 1,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        spans: [{ id: "one", name: "Read source", depth: 0, startMs: 0, durationMs: 100, status: "completed" }],
        totalMs: 200,
        visibleCount: 1,
    },
    globals: { theme: "dark" }
}
```
