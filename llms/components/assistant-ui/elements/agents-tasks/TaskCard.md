# TaskCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/TaskCard
Source: src/components/stories/assistant-ui/elements/agents-tasks/TaskCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/agents-tasks/TaskCard.stories.tsx)

## Public imports

```tsx
import { TaskCard } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
TaskCard
```

## Default render

```tsx
(args) => <TaskCard {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        label: "Inspect the workspace",
        state: "working",
        children: "Read package manifests",
        result: "3 packages found",
    }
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

### NothingToExpand

```tsx
{
    args: { label: "Inspect the workspace", state: "done", result: "3 packages found" }
}
```

### LightTheme

```tsx
{
    args: {
        label: "Inspect the workspace",
        state: "working",
        children: "Read package manifests",
        result: "3 packages found",
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        label: "Inspect the workspace",
        state: "working",
        children: "Read package manifests",
        result: "3 packages found",
    },
    globals: { theme: "dark" }
}
```
