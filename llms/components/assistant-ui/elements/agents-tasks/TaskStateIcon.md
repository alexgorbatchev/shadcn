# TaskStateIcon

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/TaskStateIcon
Source: src/components/stories/assistant-ui/elements/agents-tasks/TaskStateIcon.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/agents-tasks/TaskStateIcon.stories.tsx)

## Public imports

```tsx
import { TaskStateIcon } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
TaskStateIcon
```

## Default render

```tsx
(args) => <TaskStateIcon {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: { state: "working" }
}
```

### Waiting

```tsx
{
    args: { ...Default.args, state: "waiting" }
}
```

### Done

```tsx
{
    args: { ...Default.args, state: "done" }
}
```

### Failed

```tsx
{
    args: { ...Default.args, state: "failed" }
}
```

### Cancelled

```tsx
{
    args: { ...Default.args, state: "cancelled" }
}
```

### Partial

```tsx
{
    args: { state: "partial" }
}
```

### LightTheme

```tsx
{
    args: { state: "working" },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: { state: "working" },
    globals: { theme: "dark" }
}
```
