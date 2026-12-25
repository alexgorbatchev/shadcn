# AgentCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/AgentCard
Source: src/components/stories/assistant-ui/elements/agents-tasks/AgentCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/agents-tasks/AgentCard.stories.tsx)

## Public imports

```tsx
import { AgentCard } from "@alexgorbatchev/shadcn/assistant-ui/agent-card";
```

## React example

```tsx
import { AgentCard } from "@alexgorbatchev/shadcn/assistant-ui/agent-card";

export function Example() {
  return (
    <AgentCard
      name="Code reviewer"
      description="Reviews changes for accessibility."
      provider="Local agent"
      version="1.0"
      model="Reviewer"
      endpoint="/agents/reviewer"
      skills={[{ name: "Review", description: "Inspect a change" }]}
      connected={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  connected: boolean;
  description: string;
  endpoint: string;
  model: string;
  name: string;
  provider: string;
  skills: readonly IAgentSkill[];
  version: string;
  onConnect?: (() => void);
}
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
