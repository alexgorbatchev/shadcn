# TaskCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/agents-tasks/TaskCard
Source: src/components/stories/assistant-ui/native/agents-tasks/TaskCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/agents-tasks/TaskCard.stories.tsx)

## Public imports

```tsx
import { TaskCard } from "@alexgorbatchev/shadcn/assistant-ui/native/task-card";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  part: TaskPart;
  className?: string;
}
```

## Default component

```tsx
TaskCard
```

## Default render

```tsx
() => <NativeTaskFixture />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Completed

```tsx
{}
```

### Failed

```tsx
{
    render: () => <NativeTaskFixture state="failed"/>
}
```

### Cancelled

```tsx
{
    render: () => <NativeTaskFixture state="cancelled"/>
}
```

### Waiting

```tsx
{
    render: () => <NativeTaskFixture state="waiting"/>
}
```

### CompactDark

```tsx
{
    globals: { theme: "dark", density: "compact" }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" }
}
```

### TextResultAndTiming

```tsx
{
    render: () => (<TaskPartFixture part={{ result: "Review complete", timing: { startedAt: 1000, completedAt: 3500 } }}/>)
}
```

### ErrorWithoutResult

```tsx
{
    render: () => (<TaskPartFixture part={{ status: { type: "incomplete", reason: "error", error: "Review unavailable" } }}/>)
}
```

### ApprovalRequest

```tsx
{
    args: {},
    render: () => (<TaskPartFixture part={{
            status: { type: "requires-action", reason: "tool-calls" },
            approval: { id: "task-review", prompt: "Review this change?" },
            respondToApproval: fn(),
        }}/>)
}
```

### NestedTools

```tsx
{
    render: () => <TaskPartFixture part={{ messages: fixture_nestedTaskMessages }}/>
}
```
