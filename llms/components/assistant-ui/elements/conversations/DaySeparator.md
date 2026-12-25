# DaySeparator

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/DaySeparator
Source: src/components/stories/assistant-ui/elements/conversations/DaySeparator.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/DaySeparator.stories.tsx)

## Public imports

```tsx
import { DaySeparator } from "@alexgorbatchev/shadcn/assistant-ui/day-separator";
```

## React example

```tsx
import { DaySeparator } from "@alexgorbatchev/shadcn/assistant-ui/day-separator";

export function Example() {
  return (
    <DaySeparator
      messages={[
        {
          id: "request",
          day: "Today",
          time: "09:00",
          role: "user",
          text: "Review the component",
        },
        {
          id: "reply",
          day: "Today",
          time: "09:01",
          role: "assistant",
          text: "The component is accessible.",
        },
        {
          id: "follow-up",
          day: "Tomorrow",
          time: "10:00",
          role: "user",
          text: "Add keyboard coverage",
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
  messages: readonly IDatedMessage[];
}
```

## Default component

```tsx
DaySeparator
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Conversation

```tsx
{
    args: {
        messages: [
            { id: "request", day: "Today", time: "09:00", role: "user", text: "Review the component" },
            { id: "reply", day: "Today", time: "09:01", role: "assistant", text: "The component is accessible." },
            { id: "follow-up", day: "Tomorrow", time: "10:00", role: "user", text: "Add keyboard coverage" },
        ],
    }
}
```

### Empty

```tsx
{
    args: { messages: [] }
}
```
