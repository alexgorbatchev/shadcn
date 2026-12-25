# ShareMeter

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ShareMeter
Source: src/components/stories/assistant-ui/elements/data-visualization/ShareMeter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/data-visualization/ShareMeter.stories.tsx)

## Public imports

```tsx
import { ShareMeter } from "@alexgorbatchev/shadcn/assistant-ui/share-meter";
```

## React example

```tsx
import { ShareMeter } from "@alexgorbatchev/shadcn/assistant-ui/share-meter";

export function Example() {
  return (
    <ShareMeter label="Context used" percentage={45} valueText="450 of 1,000 tokens" />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  label: string;
  percentage: number;
  size?: "default" | "compact";
  tone?: "destructive" | "success" | "warning" | "muted" | "primary";
  valueText?: string;
}
```

## Default component

```tsx
ShareMeter
```

## Default args

```tsx
{ label: "Context used", percentage: 45, valueText: "450 of 1,000 tokens" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Partial

```tsx
{}
```

### AtCapacity

```tsx
{
    args: { percentage: 120, tone: "warning", valueText: "1,200 of 1,000 tokens" }
}
```

### Empty

```tsx
{
    args: { percentage: Number.NaN, valueText: "No usage recorded" }
}
```
