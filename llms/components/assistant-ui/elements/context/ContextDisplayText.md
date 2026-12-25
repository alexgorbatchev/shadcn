# ContextDisplayText

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/context/ContextDisplayText
Source: src/components/stories/assistant-ui/elements/context/ContextDisplayText.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/context/ContextDisplayText.stories.tsx)

## Public imports

```tsx
import { ContextDisplayText } from "@alexgorbatchev/shadcn/assistant-ui/context-display-text";
```

## React example

```tsx
import { ContextDisplayText } from "@alexgorbatchev/shadcn/assistant-ui/context-display-text";

export function Example() {
  return <ContextDisplayText modelContextWindow={10000} usage={{ totalTokens: 7500 }} />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  modelContextWindow: number;
  resetKey?: string;
  side?: "top" | "bottom" | "left" | "right";
  usage?: TokenUsage;
}
```

## Default component

```tsx
ContextDisplayText
```

## Default args

```tsx
{ modelContextWindow: 10000, usage: { totalTokens: 7500 } }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ContextDisplayText

```tsx
{}
```
