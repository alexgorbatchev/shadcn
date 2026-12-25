# MessageActions

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageActions
Source: src/components/stories/assistant-ui/elements/conversations/MessageActions.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/MessageActions.stories.tsx)

## Public imports

```tsx
import { MessageActions, type Reaction } from "@alexgorbatchev/shadcn/assistant-ui/message-actions";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  copied: boolean;
  onCopy: () => void;
  onMore: () => void;
  onReactionChange: (reaction: Reaction) => void;
  onRegenerate: () => void;
  reaction: Reaction;
  regenerating: boolean;
}
```

## Default component

```tsx
MessageActions
```

## Default args

```tsx
{
    copied: false,
    reaction: null,
    regenerating: false,
    onCopy: fn(),
    onReactionChange: fn(),
    onRegenerate: fn(),
    onMore: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Actions

```tsx
{
    render: function Render(args) {
        const [reaction, setReaction] = useState<Reaction>(args.reaction);
        const [copied, setCopied] = useState(args.copied);
        return (<MessageActions {...args} reaction={reaction} copied={copied} onCopy={() => {
                args.onCopy();
                setCopied(true);
            }} onReactionChange={(next) => {
                args.onReactionChange(next);
                setReaction(next);
            }}/>);
    }
}
```

### Regenerating

```tsx
{
    args: { copied: true, reaction: "up", regenerating: true }
}
```
