# VoiceConnectButton

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceConnectButton
Source: src/components/stories/assistant-ui/native/media-voice/VoiceConnectButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/media-voice/VoiceConnectButton.stories.tsx)

## Public imports

```tsx
import { VoiceConnectButton } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-connect-button";
import { VoiceStatusDot } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-status-dot";
```

## Default component

```tsx
VoiceConnectButton
```

## Default render

```tsx
() => (<NativeVoiceFixture>
      <VoiceConnectButton />
      <VoiceStatusDot />
    </NativeVoiceFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### CompactDark

```tsx
{
    globals: { theme: "dark", density: "compact" }
}
```

### ComfortableLight

```tsx
{
    globals: { theme: "light", density: "comfortable" }
}
```

### PendingToolAction

```tsx
{
    render: () => (<NativeVoiceFixture initialMessages={[
            {
                role: "assistant",
                content: [{ type: "text", text: "Waiting for approval" }],
                status: { type: "requires-action", reason: "tool-calls" },
            },
        ]}>
      <VoiceConnectButton />
    </NativeVoiceFixture>)
}
```
