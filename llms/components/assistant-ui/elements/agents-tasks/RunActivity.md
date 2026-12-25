# RunActivity

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/agents-tasks/RunActivity
Source: src/components/stories/assistant-ui/elements/agents-tasks/RunActivity.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/agents-tasks/RunActivity.stories.tsx)

## Public imports

```tsx
import { RunActivity } from "@alexgorbatchev/shadcn/assistant-ui/run-activity";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  entries: readonly RunActivityEntry[];
  onOpenChange: (open: boolean) => void;
  open: boolean;
  status: RunActivityStatus;
  statusLabel: string;
  // Pending decisions and recovery controls remain outside the disclosure.
  attention?: ReactNode;
  // Final-answer content remains outside the disclosure.
  children?: ReactNode;
  // Formatted from the caller's persisted run timing.
  durationLabel?: ReactNode;
}
```

## Default component

```tsx
RunActivity
```

## Default render

```tsx
(args) => <RunActivity {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        status: "complete",
        statusLabel: "Review complete",
        durationLabel: "2 seconds",
        entries: [{ id: "one", kind: "tool", label: "Read package manifests", content: "3 packages found" }],
        open: true,
        onOpenChange: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        status: "complete",
        statusLabel: "Review complete",
        durationLabel: "2 seconds",
        entries: [{ id: "one", kind: "tool", label: "Read package manifests", content: "3 packages found" }],
        open: true,
        onOpenChange: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        status: "complete",
        statusLabel: "Review complete",
        durationLabel: "2 seconds",
        entries: [{ id: "one", kind: "tool", label: "Read package manifests", content: "3 packages found" }],
        open: true,
        onOpenChange: fn(),
    },
    globals: { theme: "dark" }
}
```
