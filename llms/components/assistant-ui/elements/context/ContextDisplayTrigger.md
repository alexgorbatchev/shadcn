# ContextDisplayTrigger

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayTrigger
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayTrigger.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/context/ContextDisplayTrigger.stories.tsx)

## Public imports

```tsx
import { ContextDisplayTrigger } from "@alexgorbatchev/shadcn/assistant-ui/context-display-trigger";
import { ContextDisplayRoot } from "@alexgorbatchev/shadcn/assistant-ui/context-display-root";
import { ContextDisplayContent } from "@alexgorbatchev/shadcn/assistant-ui/context-display-content";
```

## Supporting imports

```tsx
import { ChartPieIcon } from "lucide-react";
```

## Default component

```tsx
ContextDisplayTrigger
```

## Default args

```tsx
{ children: "Usage" }
```

## Default render

```tsx
(args) => (<ContextDisplayRoot modelContextWindow={10000} usage={{ totalTokens: 7500 }}>
      <ContextDisplayTrigger {...args}>
        <ChartPieIcon aria-hidden="true" data-icon="inline-start"/>
        {args.children}
      </ContextDisplayTrigger>
      <ContextDisplayContent side="bottom"/>
    </ContextDisplayRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Keyboard

```tsx
{}
```

### Disabled

```tsx
{
    args: { disabled: true }
}
```
