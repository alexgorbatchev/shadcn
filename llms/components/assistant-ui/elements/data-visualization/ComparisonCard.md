# ComparisonCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ComparisonCard
Source: src/components/stories/assistant-ui/elements/data-visualization/ComparisonCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/ComparisonCard.stories.tsx)

## Public imports

```tsx
import { ComparisonCard } from "@alexgorbatchev/shadcn/assistant-ui/comparison-card";
```

## React example

```tsx
import { ComparisonCard } from "@alexgorbatchev/shadcn/assistant-ui/comparison-card";

export function Example() {
  return (
    <ComparisonCard
      traitLabels={["Speed", "Offline"]}
      options={[
        { id: "fast", name: "Fast", headline: "Low latency", traits: ["Quick", false] },
        {
          id: "local",
          name: "Local",
          headline: "Runs on device",
          traits: ["Steady", "Available"],
        },
      ]}
      recommendedId="local"
      reason="Choose local when working offline."
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  options: readonly IComparisonOption[];
  reason: string;
  recommendedId: string;
  traitLabels: readonly string[];
}
```

## Default component

```tsx
ComparisonCard
```

## Default args

```tsx
{
    traitLabels: ["Speed", "Offline"],
    options: [
        { id: "fast", name: "Fast", headline: "Low latency", traits: ["Quick", false] },
        { id: "local", name: "Local", headline: "Runs on device", traits: ["Steady", "Available"] },
    ],
    recommendedId: "local",
    reason: "Choose local when working offline.",
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Recommendation

```tsx
{}
```

### NoRecommendation

```tsx
{
    args: { recommendedId: "" }
}
```

### Empty

```tsx
{
    args: { options: [], reason: "No options available" }
}
```
