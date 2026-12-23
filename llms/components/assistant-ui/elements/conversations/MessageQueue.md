# MessageQueue

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/MessageQueue
Source: src/components/stories/assistant-ui/elements/conversations/MessageQueue.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/MessageQueue.stories.tsx)

## Public imports

```tsx
import { MessageQueue } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
MessageQueue
```

## Default args

```tsx
{
    running: "Reviewing the layout",
    queued: [{ id: "keyboard", text: "Check the keyboard controls" }],
    onCancel: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Queued

```tsx
{}
```

### Empty

```tsx
{
    args: { queued: [] }
}
```

### ReadOnly

```tsx
{
    args: { onCancel: undefined }
}
```
