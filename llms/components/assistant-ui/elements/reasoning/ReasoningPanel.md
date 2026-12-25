# ReasoningPanel

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningPanel
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningPanel.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/reasoning/ReasoningPanel.stories.tsx)

## Public imports

```tsx
import { ReasoningPanel } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-panel";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  onOpenChange: (open: boolean) => void;
  open: boolean;
  restingLabel: string;
  steps: IReasoningStep[];
  streaming: boolean;
  visibleSteps: number;
  elapsed?: string;
}
```

## Default component

```tsx
ReasoningPanel
```

## Default render

```tsx
(args) => <ReasoningPanel {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        steps: [{ title: "Inspect dependencies", body: "Read the package manifest before changing source." }],
        visibleSteps: 1,
        streaming: false,
        open: true,
        restingLabel: "Reasoning complete",
        onOpenChange: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        steps: [{ title: "Inspect dependencies", body: "Read the package manifest before changing source." }],
        visibleSteps: 1,
        streaming: false,
        open: true,
        restingLabel: "Reasoning complete",
        onOpenChange: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        steps: [{ title: "Inspect dependencies", body: "Read the package manifest before changing source." }],
        visibleSteps: 1,
        streaming: false,
        open: true,
        restingLabel: "Reasoning complete",
        onOpenChange: fn(),
    },
    globals: { theme: "dark" }
}
```
