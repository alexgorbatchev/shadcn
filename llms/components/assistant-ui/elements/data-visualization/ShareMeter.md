# ShareMeter

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/ShareMeter
Source: src/components/stories/assistant-ui/elements/data-visualization/ShareMeter.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/ShareMeter.stories.tsx)

## Public imports

```tsx
import { ShareMeter } from "@alexgorbatchev/shadcn/assistant-ui";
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
