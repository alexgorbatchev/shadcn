# ContextDisplay

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplay
Source: src/components/stories/assistant-ui/elements/context/ContextDisplay.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/context/ContextDisplay.stories.tsx)

## Public imports

```tsx
import { ContextDisplay } from "@alexgorbatchev/shadcn/assistant-ui/context-display";
```

## Supporting imports

```tsx
import { ChartPieIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  modelContextWindow: number;
  resetKey?: string;
  usage?: TokenUsage;
}
```

## Default component

```tsx
ContextDisplay
```

## Default args

```tsx
{ modelContextWindow: 10000, usage: { totalTokens: 9000 } }
```

## Default render

```tsx
(args) => (<ContextDisplay {...args}>
      <ContextDisplay.Trigger aria-label="Context usage">
        <ChartPieIcon aria-hidden="true" data-icon="inline-start"/>
        Usage
      </ContextDisplay.Trigger>
      <ContextDisplay.Content side="bottom"/>
    </ContextDisplay>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ContextDisplay

```tsx
{}
```
