# AgentStatus

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/AgentStatus
Source: src/components/stories/assistant-ui/elements/agents-tasks/AgentStatus.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/agents-tasks/AgentStatus.stories.tsx)

## Public imports

```tsx
import { AgentStatus } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
AgentStatus
```

## Default args

```tsx
{ state: "working", label: "Inspecting source", elapsed: "2.4s" }
```

## Default render

```tsx
(args) => <AgentStatus {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Working

```tsx
{}
```

### Waiting

```tsx
{
    args: { state: "waiting" }
}
```

### Done

```tsx
{
    args: { state: "done" }
}
```

### Failed

```tsx
{
    args: { state: "failed" }
}
```

### NoElapsedTime

```tsx
{
    args: { elapsed: undefined }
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
