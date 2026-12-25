# ContextBreakdown

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextBreakdown
Source: src/components/stories/assistant-ui/elements/context/ContextBreakdown.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/context/ContextBreakdown.stories.tsx)

## Public imports

```tsx
import { ContextBreakdown } from "@alexgorbatchev/shadcn/assistant-ui/context-breakdown";
```

## React example

```tsx
import { ContextBreakdown } from "@alexgorbatchev/shadcn/assistant-ui/context-breakdown";

export function Example() {
  return (
    <ContextBreakdown
      limit={1000}
      segments={[
        { label: "Conversation", tokens: 400, tone: "primary" },
        { label: "Files", tokens: 250, tone: "success" },
        { label: "Instructions", tokens: 100, tone: "warning" },
        { label: "Tools", tokens: 50, tone: "muted" },
      ]}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  limit: number;
  segments: readonly IContextSegment[];
  variant?: "default" | "embedded";
}
```

## Default component

```tsx
ContextBreakdown
```

## Default args

```tsx
{
    limit: 1000,
    segments: [
        { label: "Conversation", tokens: 400, tone: "primary" },
        { label: "Files", tokens: 250, tone: "success" },
        { label: "Instructions", tokens: 100, tone: "warning" },
        { label: "Tools", tokens: 50, tone: "muted" },
    ],
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Used

```tsx
{}
```

### AboveCapacity

```tsx
{
    args: { segments: [{ label: "Conversation", tokens: 1200, tone: "warning" }] }
}
```

### Empty

```tsx
{
    args: { limit: 0, segments: [] }
}
```
