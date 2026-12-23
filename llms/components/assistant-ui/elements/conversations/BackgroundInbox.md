# BackgroundInbox

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/BackgroundInbox
Source: src/components/stories/assistant-ui/elements/conversations/BackgroundInbox.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/BackgroundInbox.stories.tsx)

## Public imports

```tsx
import { BackgroundInbox } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
BackgroundInbox
```

## Default args

```tsx
{
    runs: [
        { id: "ready", title: "Review", state: "ready", elapsed: "12s", summary: "Three findings" },
        { id: "running", title: "Build", state: "running", elapsed: "5s" },
        { id: "failed", title: "Deploy", state: "failed", elapsed: "2s", summary: "Connection refused" },
    ],
    onCollect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Collect

```tsx
{}
```

### ReadOnly

```tsx
{
    args: { onCollect: undefined }
}
```

### Empty

```tsx
{
    args: { runs: [] }
}
```
