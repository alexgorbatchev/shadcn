# ScoreBreakdown

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ScoreBreakdown
Source: src/components/stories/assistant-ui/elements/data-visualization/ScoreBreakdown.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/ScoreBreakdown.stories.tsx)

## Public imports

```tsx
import { ScoreBreakdown } from "@alexgorbatchev/shadcn/assistant-ui/score-breakdown";
```

## React example

```tsx
import { ScoreBreakdown } from "@alexgorbatchev/shadcn/assistant-ui/score-breakdown";

export function Example() {
  return (
    <ScoreBreakdown
      verdict="Ready for review"
      total={90}
      outOf={100}
      criteria={[{ label: "Correctness", score: 90, weight: 1, note: "Checks passed" }]}
      visibleCount={1}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  criteria: readonly IScoreCriterion[];
  outOf: number;
  total: number;
  verdict: string;
  visibleCount: number;
}
```

## Default component

```tsx
ScoreBreakdown
```

## Default render

```tsx
(args) => <ScoreBreakdown {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        verdict: "Ready for review",
        total: 90,
        outOf: 100,
        criteria: [{ label: "Correctness", score: 90, weight: 1, note: "Checks passed" }],
        visibleCount: 1,
    }
}
```

### LightTheme

```tsx
{
    args: {
        verdict: "Ready for review",
        total: 90,
        outOf: 100,
        criteria: [{ label: "Correctness", score: 90, weight: 1, note: "Checks passed" }],
        visibleCount: 1,
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        verdict: "Ready for review",
        total: 90,
        outOf: 100,
        criteria: [{ label: "Correctness", score: 90, weight: 1, note: "Checks passed" }],
        visibleCount: 1,
    },
    globals: { theme: "dark" }
}
```
