# SharedConversation

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/SharedConversation
Source: src/components/stories/assistant-ui/elements/conversations/SharedConversation.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/conversations/SharedConversation.stories.tsx)

## Public imports

```tsx
import { SharedConversation } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
SharedConversation
```

## Default render

```tsx
(args) => <SharedConversation {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        title: "Workspace review",
        sharedBy: "Alex",
        sharedAt: "Today",
        turns: [
            { id: "user-turn", role: "user", text: "Inspect the source" },
            { id: "assistant-turn", role: "assistant", text: "The source is ready." },
        ],
        onContinue: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        title: "Workspace review",
        sharedBy: "Alex",
        sharedAt: "Today",
        turns: [
            { id: "user-turn", role: "user", text: "Inspect the source" },
            { id: "assistant-turn", role: "assistant", text: "The source is ready." },
        ],
        onContinue: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        title: "Workspace review",
        sharedBy: "Alex",
        sharedAt: "Today",
        turns: [
            { id: "user-turn", role: "user", text: "Inspect the source" },
            { id: "assistant-turn", role: "assistant", text: "The source is ready." },
        ],
        onContinue: fn(),
    },
    globals: { theme: "dark" }
}
```
