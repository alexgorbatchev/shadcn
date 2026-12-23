# ReasoningRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/reasoning/ReasoningRoot
Source: src/components/stories/assistant-ui/elements/reasoning/ReasoningRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/reasoning/ReasoningRoot.stories.tsx)

## Public imports

```tsx
import { ReasoningRoot, ReasoningTrigger, ReasoningContent, ReasoningText } from "@alexgorbatchev/shadcn/assistant-ui";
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
