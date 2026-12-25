# CostMeter

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/CostMeter
Source: src/components/stories/assistant-ui/elements/data-visualization/CostMeter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/data-visualization/CostMeter.stories.tsx)

## Public imports

```tsx
import { CostMeter } from "@alexgorbatchev/shadcn/assistant-ui/cost-meter";
```

## React example

```tsx
import { CostMeter } from "@alexgorbatchev/shadcn/assistant-ui/cost-meter";

export function Example() {
  return (
    <CostMeter
      runCost="$0.04"
      sessionCost="$0.12"
      lines={[
        {
          model: "Planner",
          inputTokens: 1500,
          outputTokens: 500,
          cost: "$0.03",
          share: 0.75,
        },
        {
          model: "Reviewer",
          inputTokens: 400,
          outputTokens: 100,
          cost: "$0.01",
          share: 0.25,
        },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  lines: readonly ICostLine[];
  runCost: string;
  sessionCost: string;
}
```

## Default component

```tsx
CostMeter
```

## Default args

```tsx
{
    runCost: "$0.04",
    sessionCost: "$0.12",
    lines: [
        { model: "Planner", inputTokens: 1500, outputTokens: 500, cost: "$0.03", share: 0.75 },
        { model: "Reviewer", inputTokens: 400, outputTokens: 100, cost: "$0.01", share: 0.25 },
    ],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Breakdown

```tsx
{}
```

### Empty

```tsx
{
    args: { runCost: "$0.00", sessionCost: "$0.00", lines: [] }
}
```
