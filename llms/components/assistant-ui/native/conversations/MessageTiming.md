# MessageTiming

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/conversations/MessageTiming
Source: src/components/stories/assistant-ui/native/conversations/MessageTiming.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/native/conversations/MessageTiming.stories.tsx)

## Public imports

```tsx
import { MessageTiming } from "@alexgorbatchev/shadcn/assistant-ui/native/message-timing";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  className?: string;
  side?: "top" | "bottom" | "left" | "right";
}
```

## Default component

```tsx
MessageTiming
```

## Default render

```tsx
(args) => (<MessageMetadataFixture messages={[
        {
            role: "assistant",
            content: "Complete",
            metadata: {
                timing: {
                    streamStartTime: 0,
                    firstTokenTime: 125,
                    totalStreamTime: 1250,
                    tokensPerSecond: 20,
                    totalChunks: 25,
                    toolCallCount: 0,
                },
            },
        },
    ]}>
      <MessageTiming {...args}/>
    </MessageMetadataFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### KeyboardDetails

```tsx
{}
```

### Streaming

```tsx
{
    render: () => (<MessageMetadataFixture messages={[
            {
                role: "assistant",
                content: "Still working",
                metadata: { timing: { streamStartTime: 0, totalChunks: 2, toolCallCount: 0 } },
            },
        ]}>
      <MessageTiming />
    </MessageMetadataFixture>)
}
```

### Minimal

```tsx
{
    render: () => (<MessageMetadataFixture messages={[
            {
                role: "assistant",
                content: "Complete",
                metadata: { timing: { streamStartTime: 0, totalStreamTime: 50, totalChunks: 1, toolCallCount: 0 } },
            },
        ]}>
      <MessageTiming />
    </MessageMetadataFixture>)
}
```
