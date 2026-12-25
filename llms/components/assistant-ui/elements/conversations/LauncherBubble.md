# LauncherBubble

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/LauncherBubble
Source: src/components/stories/assistant-ui/elements/conversations/LauncherBubble.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/conversations/LauncherBubble.stories.tsx)

## Public imports

```tsx
import { LauncherBubble } from "@alexgorbatchev/shadcn/assistant-ui/launcher-bubble";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  greeting: string;
  open: boolean;
  prompts: readonly string[];
  unread: number;
  onPick?: ((prompt: string) => void);
  onStart?: (() => void);
  onToggle?: (() => void);
  replyExpectation?: string;
}
```

## Default component

```tsx
LauncherBubble
```

## Default args

```tsx
{
    open: false,
    unread: 3,
    greeting: "How can I help?",
    prompts: ["Inspect the service", "Explain an error"],
    replyExpectation: "Replies when the agent is available",
    onToggle: fn(),
    onPick: fn(),
    onStart: fn(),
}
```

## Default render

```tsx
function Interactive(args) {
    const [open, setOpen] = useState(args.open);
    return (<LauncherBubble {...args} open={open} onToggle={() => {
            args.onToggle?.();
            setOpen(!open);
        }}/>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### OpenAndPick

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { open: true, onToggle: undefined, onPick: undefined, onStart: undefined },
    render: (args) => <LauncherBubble {...args}/>
}
```

### Unavailable

```tsx
{
    args: { onToggle: undefined },
    render: (args) => <LauncherBubble {...args}/>
}
```
