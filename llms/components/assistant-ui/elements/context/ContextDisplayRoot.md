# ContextDisplayRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayRoot
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/context/ContextDisplayRoot.stories.tsx)

## Public imports

```tsx
import { ContextDisplayRoot } from "@alexgorbatchev/shadcn/assistant-ui/context-display-root";
import { ContextDisplayTrigger } from "@alexgorbatchev/shadcn/assistant-ui/context-display-trigger";
import { ContextDisplayContent } from "@alexgorbatchev/shadcn/assistant-ui/context-display-content";
```

## Supporting imports

```tsx
import { ChartPieIcon } from "lucide-react";
```

## React example

```tsx
import { ContextDisplayRoot } from "@alexgorbatchev/shadcn/assistant-ui/context-display-root";
import { ContextDisplayTrigger } from "@alexgorbatchev/shadcn/assistant-ui/context-display-trigger";
import { ChartPieIcon } from "lucide-react";
import { ContextDisplayContent } from "@alexgorbatchev/shadcn/assistant-ui/context-display-content";

export function Example() {
  return (
    <ContextDisplayRoot
      modelContextWindow={10000}
      usage={{
        totalTokens: 7500,
        inputTokens: 6000,
        cachedInputTokens: 4000,
        outputTokens: 1500,
      }}
    >
      <ContextDisplayTrigger aria-label="Context usage">
        <ChartPieIcon aria-hidden="true" data-icon="inline-start" />
        Usage
      </ContextDisplayTrigger>
      <ContextDisplayContent side="bottom" />
    </ContextDisplayRoot>
  );
}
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
ContextDisplayRoot
```

## Default args

```tsx
{
    modelContextWindow: 10000,
    usage: { totalTokens: 7500, inputTokens: 6000, cachedInputTokens: 4000, outputTokens: 1500 },
}
```

## Default render

```tsx
(args) => (<ContextDisplayRoot {...args}>
      <ContextDisplayTrigger aria-label="Context usage">
        <ChartPieIcon aria-hidden="true" data-icon="inline-start"/>
        Usage
      </ContextDisplayTrigger>
      <ContextDisplayContent side="bottom"/>
    </ContextDisplayRoot>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Usage

```tsx
{}
```

### NoUsage

```tsx
{
    args: { usage: undefined }
}
```
