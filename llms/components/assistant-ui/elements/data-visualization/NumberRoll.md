# NumberRoll

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/data-visualization/NumberRoll
Source: src/components/stories/assistant-ui/elements/data-visualization/NumberRoll.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/data-visualization/NumberRoll.stories.tsx)

## Public imports

```tsx
import { NumberRoll } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
NumberRoll
```

## Default args

```tsx
{ value: 99, locales: "en-US", duration: 5000 }
```

## Default render

```tsx
(args) => <NumberRollScene {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Changing

```tsx
{}
```

### Currency

```tsx
{
    args: { format: { style: "currency", currency: "USD" }, prefix: "~", suffix: " total", duration: 0 }
}
```

### Localized

```tsx
{
    args: { value: -12.5, locales: "ar-EG", duration: 0 }
}
```

### UpwardTrend

```tsx
{
    args: { value: 1000, trend: "up" }
}
```

### DownwardTrend

```tsx
{
    args: { trend: "down", duration: 0 }
}
```

### DefaultDuration

```tsx
{
    render: () => <NumberRollScene value={99} locales="en-US"/>
}
```

### InvalidDuration

```tsx
{
    args: { duration: Number.NaN }
}
```
