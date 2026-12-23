# ToolTimeline

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ToolTimeline
Source: src/components/stories/assistant-ui/elements/tools-approvals/ToolTimeline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/tools-approvals/ToolTimeline.stories.tsx)

## Public imports

```tsx
import { ToolTimeline } from "@alexgorbatchev/shadcn/assistant-ui";
```

## Supporting imports

```tsx
import { FileTextIcon } from "lucide-react";
```

## Default component

```tsx
ToolTimeline
```

## Default render

```tsx
(args) => <ToolTimeline {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        steps: [{ id: "one", verb: "Read", chip: "package.json", icon: FileTextIcon }],
        visibleSteps: 1,
        streaming: false,
        open: true,
        onOpenChange: fn(),
        restingLabel: "Source reviewed",
        activeLabel: "Reviewing source",
        stats: [{ file: "workspace.ts", added: 2, removed: 1 }],
    }
}
```

### LightTheme

```tsx
{
    args: {
        steps: [{ id: "one", verb: "Read", chip: "package.json", icon: FileTextIcon }],
        visibleSteps: 1,
        streaming: false,
        open: true,
        onOpenChange: fn(),
        restingLabel: "Source reviewed",
        activeLabel: "Reviewing source",
        stats: [{ file: "workspace.ts", added: 2, removed: 1 }],
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        steps: [{ id: "one", verb: "Read", chip: "package.json", icon: FileTextIcon }],
        visibleSteps: 1,
        streaming: false,
        open: true,
        onOpenChange: fn(),
        restingLabel: "Source reviewed",
        activeLabel: "Reviewing source",
        stats: [{ file: "workspace.ts", added: 2, removed: 1 }],
    },
    globals: { theme: "dark" }
}
```
