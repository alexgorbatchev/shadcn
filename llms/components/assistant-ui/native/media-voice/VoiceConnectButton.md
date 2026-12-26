# VoiceConnectButton

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceConnectButton
Source: src/components/stories/assistant-ui/native/media-voice/VoiceConnectButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/media-voice/VoiceConnectButton.stories.tsx)

## Public imports

```tsx
import { VoiceConnectButton } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-connect-button";
import { VoiceStatusDot } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-status-dot";
```

## Supporting imports

```tsx
import { AuiIf } from "@assistant-ui/react";
```

## Default component

```tsx
VoiceConnectButton
```

## Default render

```tsx
() => (<NativeVoiceFixture>
      <div className="flex min-h-control flex-wrap items-center gap-4 text-base">
        <AuiIf condition={(state) => state.thread.voice === undefined || state.thread.voice.status.type === "ended"}>
          <VoiceConnectButton />
        </AuiIf>
        <div className="flex items-center gap-2">
          <VoiceStatusDot />
          <VoiceStateLabel />
        </div>
      </div>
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
