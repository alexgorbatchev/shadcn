# ContextDisplayRing

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/context/ContextDisplayRing
Source: src/components/stories/assistant-ui/native/context/ContextDisplayRing.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/context/ContextDisplayRing.stories.tsx)

## Public imports

```tsx
import { ContextDisplayRing } from "@alexgorbatchev/shadcn/assistant-ui/native";
```

## Default component

```tsx
ContextDisplayRing
```

## Default args

```tsx
{ modelContextWindow: 10000 }
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture initialMessages={[
        { role: "assistant", content: "Complete", metadata: { custom: { usage: { totalTokens: 7500 } } } },
    ]}>
      <ContextDisplayRing {...args}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### RuntimeUsage

```tsx
{}
```

### ExplicitUsage

```tsx
{
    args: { usage: { totalTokens: 2000 } }
}
```
