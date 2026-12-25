# MessagePair

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessagePair
Source: src/components/stories/assistant-ui/elements/conversations/MessagePair.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/conversations/MessagePair.stories.tsx)

## Public imports

```tsx
import { MessagePair } from "@alexgorbatchev/shadcn/assistant-ui/message-pair";
```

## React example

```tsx
import { MessagePair } from "@alexgorbatchev/shadcn/assistant-ui/message-pair";

export function Example() {
  return (
    <MessagePair
      userMessage="Explain the change"
      words={["First", "second", "final"]}
      visibleWords={3}
      streaming={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  streaming: boolean;
  userMessage: string;
  visibleWords: number;
  words: readonly string[];
  onCopy?: (() => void);
  onRegenerate?: (() => void);
  variant?: "bubble" | "flat";
}
```

## Default component

```tsx
MessagePair
```

## Default args

```tsx
{
    userMessage: "Explain the change",
    words: ["First", "second", "final"],
    visibleWords: 3,
    streaming: false,
    onCopy: fn(),
    onRegenerate: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Actions

```tsx
{}
```

### Streaming

```tsx
{
    args: { visibleWords: 2, streaming: true }
}
```

### Empty

```tsx
{
    args: { visibleWords: -1, onCopy: undefined, onRegenerate: undefined, variant: "flat" }
}
```
