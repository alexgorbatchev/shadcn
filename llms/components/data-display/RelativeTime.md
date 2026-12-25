# RelativeTime

Story: @alexgorbatchev/shadcn/components/data-display/RelativeTime
Source: src/components/stories/data-display/RelativeTime.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/data-display/RelativeTime.stories.tsx)

## Public imports

```tsx
import { RelativeTime } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // Null or an unreadable value shows `fallback`.
  value: TimeValue | null | undefined;
  // Shown when there is no time, such as "never".
  fallback?: ReactNode;
  // Formats the exact time shown on hover. The reader's locale and time zone by default.
  formatTitle?: ((date: Date) => string);
  // Fixes the time the text is relative to and stops it updating.
  now?: TimeValue;
  // `second` counts the first minute, as "12s ago", and updates every second until then; `minute` (the default) reads
  // "just now" for that minute.
  smallestUnit?: RelativeTimeUnit;
}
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
