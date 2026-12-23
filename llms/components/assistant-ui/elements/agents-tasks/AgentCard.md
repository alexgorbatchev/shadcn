# AgentCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/AgentCard
Source: src/components/stories/assistant-ui/elements/agents-tasks/AgentCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/agents-tasks/AgentCard.stories.tsx)

## Public imports

```tsx
import { AgentCard } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
AgentCard
```

## Default args

```tsx
{
    name: "Code reviewer",
    description: "Reviews changes for accessibility.",
    provider: "Local agent",
    version: "1.0",
    model: "Reviewer",
    endpoint: "/agents/reviewer",
    skills: [{ name: "Review", description: "Inspect a change" }],
    connected: false,
    onConnect: fn(),
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Available

```tsx
{}
```

### Connected

```tsx
{
    args: { connected: true }
}
```

### Unavailable

```tsx
{
    args: { onConnect: undefined, skills: [] }
}
```
