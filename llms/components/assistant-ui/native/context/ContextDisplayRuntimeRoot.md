# ContextDisplayRuntimeRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/context/ContextDisplayRuntimeRoot
Source: src/components/stories/assistant-ui/native/context/ContextDisplayRuntimeRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/context/ContextDisplayRuntimeRoot.stories.tsx)

## Public imports

```tsx
import { ContextDisplayRuntimeRoot } from "@alexgorbatchev/shadcn/assistant-ui/native/context-display-runtime-root";
import { ContextDisplayTrigger } from "@alexgorbatchev/shadcn/assistant-ui/context-display-trigger";
import { ContextDisplayContent } from "@alexgorbatchev/shadcn/assistant-ui/context-display-content";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  children: ReactNode;
  modelContextWindow: number;
}
```

## Default component

```tsx
ContextDisplayRuntimeRoot
```

## Default args

```tsx
{ modelContextWindow: 10000 }
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture initialMessages={[
        { role: "assistant", content: "Complete", metadata: { custom: { usage: { totalTokens: 4500 } } } },
    ]}>
      <ContextDisplayRuntimeRoot {...args}>
        <ContextDisplayTrigger aria-label="Context usage">Usage</ContextDisplayTrigger>
        <ContextDisplayContent />
      </ContextDisplayRuntimeRoot>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ContextDisplayRuntimeRoot

```tsx
{}
```
