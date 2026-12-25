# Reasoning

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/reasoning/Reasoning
Source: src/components/stories/assistant-ui/native/reasoning/Reasoning.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/native/reasoning/Reasoning.stories.tsx)

## Public imports

```tsx
import { Reasoning } from "@alexgorbatchev/shadcn/assistant-ui/native/reasoning";
```

## Supporting imports

```tsx
import { ThreadPrimitive } from "@assistant-ui/react";
```

## Default component

```tsx
Reasoning.Root
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture>
      <ThreadPrimitive.Root>
        <ThreadPrimitive.Viewport>
          <Reasoning.Root {...args}>
            <Reasoning.Trigger>Reasoning details</Reasoning.Trigger>
            <Reasoning.Content>
              <Reasoning.Text>Inspect service health before proposing a change.</Reasoning.Text>
            </Reasoning.Content>
          </Reasoning.Root>
        </ThreadPrimitive.Viewport>
      </ThreadPrimitive.Root>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Disclosure

```tsx
{}
```

### Streaming

```tsx
{
    args: { streaming: true }
}
```

### ObjectRef

```tsx
{
    render: () => <ReasoningRefFixture kind="object" onAttach={fn()} onRelease={fn()}/>
}
```

### CallbackRef

```tsx
{
    render: function Render() {
        const attach = fn();
        const release = fn();
        return <ReasoningRefFixture kind="callback" onAttach={attach} onRelease={release}/>;
    }
}
```

### CleanupRef

```tsx
{
    render: () => <ReasoningRefFixture kind="cleanup" onAttach={fn()} onRelease={fn()}/>
}
```
