# Sparkline

Story: @alexgorbatchev/shadcn/components/data-display/Sparkline
Source: src/components/stories/data-display/Sparkline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/Sparkline.stories.tsx)

## Public imports

```tsx
import { Sparkline } from "@alexgorbatchev/shadcn/chart";
```

## Default component

```tsx
Sparkline
```

## Default args

```tsx
{ label: "Weekly revenue", values: [4, 6, 3, 8, 10] }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Line

```tsx
{}
```

### Area

```tsx
{
    args: { type: "area" }
}
```

### Bar

```tsx
{
    args: { type: "bar" }
}
```
