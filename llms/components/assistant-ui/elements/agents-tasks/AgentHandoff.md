# AgentHandoff

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/AgentHandoff
Source: src/components/stories/assistant-ui/elements/agents-tasks/AgentHandoff.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/agents-tasks/AgentHandoff.stories.tsx)

## Public imports

```tsx
import { AgentHandoff } from "@alexgorbatchev/shadcn/assistant-ui/agent-handoff";
```

## React example

```tsx
import { AgentHandoff } from "@alexgorbatchev/shadcn/assistant-ui/agent-handoff";

export function Example() {
  return (
    <AgentHandoff
      from="Planner"
      to="Reviewer"
      reason="Review the proposed changes"
      carried={["Three packages inspected"]}
      settled={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  carried: readonly string[];
  from: string;
  reason: string;
  settled: boolean;
  to: string;
}
```

## Default component

```tsx
AgentHandoff
```

## Default args

```tsx
{
    from: "Planner",
    to: "Reviewer",
    reason: "Review the proposed changes",
    carried: ["Three packages inspected"],
    settled: false,
}
```

## Default render

```tsx
(args) => <AgentHandoff {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Transferring

```tsx
{}
```

### Settled

```tsx
{
    args: { settled: true }
}
```

### NoCarriedContext

```tsx
{
    args: { carried: [] }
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
