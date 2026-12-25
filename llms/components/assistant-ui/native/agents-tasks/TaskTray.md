# TaskTray

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/agents-tasks/TaskTray
Source: src/components/stories/assistant-ui/native/agents-tasks/TaskTray.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/native/agents-tasks/TaskTray.stories.tsx)

## Public imports

```tsx
import { TaskTray } from "@alexgorbatchev/shadcn/assistant-ui/native/task-tray";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  className?: string;
}
```

## Default component

```tsx
TaskTray
```

## Default render

```tsx
() => <TaskTrayFixture />
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### PaginationAndReopen

```tsx
{}
```

### Waiting

```tsx
{
    render: () => <TaskTrayFixture state="waiting" count={1}/>
}
```

### Failed

```tsx
{
    render: () => <TaskTrayFixture state="failed" count={1}/>
}
```

### MultipleRunning

```tsx
{
    render: () => <TaskTrayFixture state="running" count={2}/>
}
```

### Empty

```tsx
{
    render: () => <TaskTrayFixture count={0}/>
}
```
