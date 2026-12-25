# ToolTimeline

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/tools-approvals/ToolTimeline
Source: src/components/stories/assistant-ui/elements/tools-approvals/ToolTimeline.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/tools-approvals/ToolTimeline.stories.tsx)

## Public imports

```tsx
import { ToolTimeline } from "@alexgorbatchev/shadcn/assistant-ui/tool-timeline";
```

## Supporting imports

```tsx
import { FileTextIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  activeLabel: string;
  onOpenChange: (open: boolean) => void;
  open: boolean;
  restingLabel: string;
  stats: ITimelineStat[];
  steps: readonly ITimelineStep[];
  streaming: boolean;
  visibleSteps: number;
}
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
