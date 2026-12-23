# RelativeTime

Story: @alexgorbatchev/shadcn/components/data-display/RelativeTime
Source: src/components/stories/data-display/RelativeTime.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/data-display/RelativeTime.stories.tsx)

## Public imports

```tsx
import { RelativeTime } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
RelativeTime
```

## Default args

```tsx
{ value: "2026-03-04T11:55:00Z", now }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Past

```tsx
{
    args: { formatTitle: (date) => date.toISOString() }
}
```

### Future

```tsx
{
    args: { value: "2026-03-06T13:00:00Z" }
}
```

### Seconds

```tsx
{
    args: { value: "2026-03-04T11:59:48Z", smallestUnit: "second" }
}
```

### NoTime

```tsx
{
    args: { value: null, fallback: "never" }
}
```
