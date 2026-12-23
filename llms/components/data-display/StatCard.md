# StatCard

Story: @alexgorbatchev/shadcn/components/data-display/StatCard
Source: src/components/stories/data-display/StatCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/StatCard.stories.tsx)

## Public imports

```tsx
import { StatCard } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
StatCard
```

## Default args

```tsx
{
    label: "Revenue",
    value: "$24,580",
    change: "+12%",
    changeIntent: "positive",
    description: "Compared with the previous month.",
    children: <a href="#revenue">View revenue report</a>,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### Decrease

```tsx
{
    args: { change: "-5%", changeIntent: "negative", children: undefined, description: undefined }
}
```

### Neutral

```tsx
{
    args: { change: "No change", changeIntent: "neutral" }
}
```

### Loading

```tsx
{
    args: { loading: true, change: undefined }
}
```
