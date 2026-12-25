# MessageTiming

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageTiming
Source: src/components/stories/assistant-ui/elements/conversations/MessageTiming.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/MessageTiming.stories.tsx)

## Public imports

```tsx
import { MessageTiming } from "@alexgorbatchev/shadcn/assistant-ui/message-timing";
```

## React example

```tsx
import { MessageTiming } from "@alexgorbatchev/shadcn/assistant-ui/message-timing";

export function Example() {
  return (
    <MessageTiming
      stats={[
        { label: "First token", value: "240ms" },
        { label: "Speed", value: "42 tokens/s" },
      ]}
      streaming
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  stats: readonly ILabelValue[];
  streaming?: boolean;
}
```

## Default component

```tsx
MessageTiming
```

## Default args

```tsx
{
    stats: [
        { label: "First token", value: "240ms" },
        { label: "Speed", value: "42 tokens/s" },
    ],
    streaming: true,
}
```

## Default render

```tsx
(args) => <MessageTiming {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Streaming

```tsx
{}
```

### Completed

```tsx
{
    args: { streaming: false }
}
```

### NoStats

```tsx
{
    args: { stats: [] }
}
```

### LightTheme

```tsx
{
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    globals: { theme: "dark" }
}
```
