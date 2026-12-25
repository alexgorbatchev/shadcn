# AgentPlan

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/AgentPlan
Source: src/components/stories/assistant-ui/elements/agents-tasks/AgentPlan.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/agents-tasks/AgentPlan.stories.tsx)

## Public imports

```tsx
import { AgentPlan } from "@alexgorbatchev/shadcn/assistant-ui/agent-plan";
```

## React example

```tsx
import { AgentPlan } from "@alexgorbatchev/shadcn/assistant-ui/agent-plan";

export function Example() {
  return (
    <AgentPlan
      steps={[
        { id: "inspect", label: "Inspect", description: "Read the request" },
        { id: "implement", label: "Implement", description: "Apply the change" },
        "Verify",
      ]}
      activeIndex={1}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeIndex: number;
  steps: readonly (string | IAgentPlanStep)[];
  title?: string;
}
```

## Default component

```tsx
AgentPlan
```

## Default args

```tsx
{
    steps: [
        { id: "inspect", label: "Inspect", description: "Read the request" },
        { id: "implement", label: "Implement", description: "Apply the change" },
        "Verify",
    ],
    activeIndex: 1,
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### InProgress

```tsx
{}
```

### Completed

```tsx
{
    args: { activeIndex: 100 }
}
```

### Empty

```tsx
{
    args: { steps: [], activeIndex: 0 }
}
```
