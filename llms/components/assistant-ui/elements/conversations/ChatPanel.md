# ChatPanel

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/conversations/ChatPanel
Source: src/components/stories/assistant-ui/elements/conversations/ChatPanel.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/conversations/ChatPanel.stories.tsx)

## Public imports

```tsx
import { ChatPanel, ChatPanelAssistantMessage, ChatPanelComposer, ChatPanelMessages, ChatPanelTyping, ChatPanelUserMessage } from "@alexgorbatchev/shadcn/assistant-ui/chat-panel";
```

## Supporting imports

```tsx
import { useState } from "react";
```

## Default component

```tsx
ChatPanelComposer
```

## Default args

```tsx
{ placeholder: "Ask about the service", onSend: fn() }
```

## Default render

```tsx
function Conversation(args) {
    const [value, setValue] = useState("");
    const [submitted, setSubmitted] = useState("");
    return (<ChatPanel>
        <ChatPanelMessages>
          <ChatPanelUserMessage>Inspect the service</ChatPanelUserMessage>
          <ChatPanelAssistantMessage>The service is healthy.</ChatPanelAssistantMessage>
          {submitted ? <ChatPanelUserMessage>{submitted}</ChatPanelUserMessage> : null}
        </ChatPanelMessages>
        <ChatPanelComposer {...args} value={value} onValueChange={setValue} onSend={() => {
            args.onSend?.();
            setSubmitted(value);
            setValue("");
        }}/>
      </ChatPanel>);
}
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Submit

```tsx
{}
```

### Compact

```tsx
{
    globals: { density: "compact" }
}
```

### Typing

```tsx
{
    render: () => (<ChatPanel>
      <ChatPanelMessages>
        <ChatPanelUserMessage>Hello</ChatPanelUserMessage>
        <ChatPanelTyping />
      </ChatPanelMessages>
    </ChatPanel>)
}
```

### Unavailable

```tsx
{
    render: (args) => <ChatPanelComposer {...args} value="Ready to send" onSend={undefined}/>
}
```
