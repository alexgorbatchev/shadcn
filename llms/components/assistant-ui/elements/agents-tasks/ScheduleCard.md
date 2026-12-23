# ScheduleCard

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/ScheduleCard
Source: src/components/stories/assistant-ui/elements/agents-tasks/ScheduleCard.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/agents-tasks/ScheduleCard.stories.tsx)

## Public imports

```tsx
import { ScheduleCard } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Default component

```tsx
ScheduleCard
```

## Default render

```tsx
(args) => <ScheduleCard {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        name: "Review source",
        cadence: "Every weekday",
        nextRun: "Tomorrow at 9 AM",
        enabled: true,
        history: [{ id: "one", at: "Today", ok: true }],
        onToggle: fn(),
    }
}
```

### Paused

```tsx
{
    args: { ...Default.args, enabled: false }
}
```

### LightTheme

```tsx
{
    args: {
        name: "Review source",
        cadence: "Every weekday",
        nextRun: "Tomorrow at 9 AM",
        enabled: true,
        history: [{ id: "one", at: "Today", ok: true }],
        onToggle: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        name: "Review source",
        cadence: "Every weekday",
        nextRun: "Tomorrow at 9 AM",
        enabled: true,
        history: [{ id: "one", at: "Today", ok: true }],
        onToggle: fn(),
    },
    globals: { theme: "dark" }
}
```

### ReadOnly

```tsx
{
    args: { ...Default.args, onToggle: undefined }
}
```
