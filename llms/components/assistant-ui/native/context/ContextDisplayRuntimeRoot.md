# ContextDisplayRuntimeRoot

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/context/ContextDisplayRuntimeRoot
Source: src/components/stories/assistant-ui/native/context/ContextDisplayRuntimeRoot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/context/ContextDisplayRuntimeRoot.stories.tsx)

## Public imports

```tsx
import { ContextDisplayRuntimeRoot } from "@alexgorbatchev/shadcn/assistant-ui/native";
import { ContextDisplayTrigger, ContextDisplayContent } from "@alexgorbatchev/shadcn/assistant-ui";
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
