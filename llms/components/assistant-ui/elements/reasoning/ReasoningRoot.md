# ReasoningRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningRoot
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/reasoning/ReasoningRoot.stories.tsx)

## Public imports

```tsx
import { ReasoningRoot } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-root";
import { ReasoningTrigger } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-trigger";
import { ReasoningContent } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-content";
import { ReasoningText } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-text";
```

## React example

```tsx
import { ReasoningRoot } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-root";
import { ReasoningTrigger } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-trigger";
import { ReasoningContent } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-content";
import { ReasoningText } from "@alexgorbatchev/shadcn/assistant-ui/reasoning-text";

export function Example() {
  return (
    <ReasoningRoot>
      <ReasoningTrigger />
      <ReasoningContent>
        <ReasoningText>Inspect the package manifest</ReasoningText>
      </ReasoningContent>
    </ReasoningRoot>
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  analytics?: false | IAnalyticsOptions;
  // Whether the collapsible panel is initially open.
  // 
  // To render a controlled collapsible, use the `open` prop instead.
  defaultOpen?: boolean;
  // Called right before the disclosure animates, on toggle and on streaming transitions.
  onAnimationStart?: (((event: BaseUIEvent<AnimationEvent<HTMLDivElement>>) => void) & (() => void));
  onOpenChange?: ((open: boolean) => void);
  open?: boolean;
  // Whether the reasoning is currently streaming. While `true` the
  // disclosure is held open with a bottom-pinned live preview; when
  // streaming ends it returns to `defaultOpen`, and the first manual
  // toggle takes over the open/close state permanently. The live preview
  // keeps following the newest tokens while the disclosure is open during
  // streaming, even after a manual toggle, and pauses while the reader is
  // scrolled up.
  streaming?: boolean;
  variant?: "outline" | "ghost" | "muted" | null;
}
```

## Default component

```tsx
ReasoningRoot
```

## Default render

```tsx
(args) => (<ReasoningRoot {...args}>
      <ReasoningTrigger />
      <ReasoningContent>
        <ReasoningText>Inspect the package manifest</ReasoningText>
      </ReasoningContent>
    </ReasoningRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {}
}
```

### Expanded

```tsx
{
    args: { ...Default.args, defaultOpen: true }
}
```

### Streaming

```tsx
{
    args: { ...Default.args, streaming: true }
}
```

### LightTheme

```tsx
{
    args: {},
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {},
    globals: { theme: "dark" }
}
```

### Controlled

```tsx
{
    args: { open: true, onOpenChange: fn(), className: fn(() => "w-full") }
}
```

### StreamingScroll

```tsx
{
    args: { onAnimationStart: fn() },
    render: (args) => <ReasoningPreviewFixture onAnimationStart={args.onAnimationStart}/>
}
```

### ExpandedStreamingTransitions

```tsx
{
    args: { onAnimationStart: fn() },
    render: (args) => <ReasoningPreviewFixture defaultOpen onAnimationStart={args.onAnimationStart}/>
}
```
