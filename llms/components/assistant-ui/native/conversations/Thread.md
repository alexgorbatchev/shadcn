# Thread

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/conversations/Thread
Source: src/components/stories/assistant-ui/native/conversations/Thread.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/conversations/Thread.stories.tsx)

## Public imports

```tsx
import { Button, Stack, Text } from "@alexgorbatchev/shadcn";
import { Thread } from "@alexgorbatchev/shadcn/assistant-ui/native/thread";
```

## Supporting imports

```tsx
import { XIcon } from "lucide-react";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  autoFocus?: boolean;
  components?: ThreadComponents;
  // Content above the message box, such as what the next message is about.
  composerHeader?: ReactNode;
  // Ref to the thread composer's native input.
  composerInputRef?: Ref<HTMLTextAreaElement>;
  // Place the composer at the bottom even before the first message.
  emptyComposerPosition?: "center" | "bottom";
  // Native viewport behavior and ref, including scroll restoration.
  viewportProps?: Omit<ComponentPropsWithRef<typeof ThreadPrimitive.Viewport>, "children" | "render">;
}
```

## Default component

```tsx
Thread
```

## Story controls

```tsx
{
    viewportProps: {
        table: {
            type: { summary: 'Omit<ComponentPropsWithRef<typeof ThreadPrimitive.Viewport>, "children" | "render">' },
        },
    },
}
```

## Default args

```tsx
{ autoFocus: false }
```

## Default render

```tsx
(args) => (<NativeRuntimeFixture>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### ConsumerControls

```tsx
{
    render: () => (<NativeRuntimeFixture fitContent>
      <ThreadConsumerControlsFixture />
    </NativeRuntimeFixture>)
}
```

### BottomComposer

```tsx
{
    args: { emptyComposerPosition: "bottom" }
}
```

### HeaderAboveComposer

```tsx
{
    args: {
        emptyComposerPosition: "bottom",
        composerHeader: (<Stack direction="horizontal" justify="between" align="center" gap="control">
        <Text size="sm">Talking about: Modern art museum</Text>
        <Button variant="ghost" size="icon-sm" aria-label="Clear subject" onClick={clearSubject}>
          <XIcon />
        </Button>
      </Stack>),
    }
}
```

### ComposerGrowsWithText

```tsx
{}
```

### SpokenExchange

```tsx
{
    render: (args) => (<NativeRuntimeFixture initialMessages={fixture_voiceExchange}>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
}
```

### OpensAtLatestMessage

```tsx
{
    render: (args) => (<NativeRuntimeFixture initialMessages={fixture_longConversation}>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
}
```

### InlineFilesAndImages

```tsx
{
    render: (args) => (<NativeRuntimeFixture initialMessages={fixture_inlineMedia}>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
}
```

### CustomPartGroups

```tsx
{
    render: (args) => (<NativeRuntimeFixture fitContent initialMessages={fixture_groupedMessage}>
      <Thread {...args} components={{ ReasoningGroup: ThreadReasoningFixture, ToolGroup: ThreadToolsFixture }}/>
    </NativeRuntimeFixture>)
}
```

### CustomToolGroupBetweenText

```tsx
{
    render: (args) => (<NativeRuntimeFixture fitContent initialMessages={fixture_toolsBetweenText}>
      <Thread {...args} components={{ ToolGroup: ThreadToolsFixture }}/>
    </NativeRuntimeFixture>)
}
```

### Empty

```tsx
{}
```

### ShortConversationViewport

```tsx
{
    render: (args) => (<NativeRuntimeFixture fitContent>
      <div data-testid="ShortConversationViewport" className="h-35 w-75 max-w-full shrink-0">
        <Thread {...args}/>
      </div>
    </NativeRuntimeFixture>)
}
```

### SendAndRegenerate

```tsx
{}
```

### EditMessage

```tsx
{}
```

### CancelGeneration

```tsx
{
    render: (args) => (<NativeRuntimeFixture adapter={fixture_pendingChatModelAdapter}>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
}
```

### Error

```tsx
{
    render: (args) => (<NativeRuntimeFixture adapter={fixture_errorChatModelAdapter}>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
}
```

### ToolResult

```tsx
{
    render: (args) => (<NativeRuntimeFixture initialMessages={fixture_toolCallMessages}>
      <Thread {...args}/>
    </NativeRuntimeFixture>)
}
```
