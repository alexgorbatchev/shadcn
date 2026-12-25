# VoiceConversation

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/VoiceConversation
Source: src/components/stories/assistant-ui/elements/media-voice/VoiceConversation.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/elements/media-voice/VoiceConversation.stories.tsx)

## Public imports

```tsx
import { VoiceConversation } from "@alexgorbatchev/shadcn/assistant-ui/voice-conversation";
```

## React example

```tsx
import { VoiceConversation } from "@alexgorbatchev/shadcn/assistant-ui/voice-conversation";

export function Example() {
  return (
    <VoiceConversation
      mode="speaking"
      amplitude={0.5}
      transcript={[{ id: "one", role: "assistant", text: "Your workspace is ready" }]}
      muted={false}
    />
  );
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  amplitude: number;
  mode: VoiceMode;
  transcript: readonly IConversationTurn[];
  muted?: boolean;
  onEnd?: (() => void);
  onInterrupt?: (() => void);
  onToggleMute?: (() => void);
}
```

## Default component

```tsx
VoiceConversation
```

## Default render

```tsx
(args) => <VoiceConversation {...args}/>
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{
    args: {
        mode: "speaking",
        amplitude: 0.5,
        transcript: [{ id: "one", role: "assistant", text: "Your workspace is ready" }],
        muted: false,
        onToggleMute: fn(),
        onInterrupt: fn(),
        onEnd: fn(),
    }
}
```

### LightTheme

```tsx
{
    args: {
        mode: "speaking",
        amplitude: 0.5,
        transcript: [{ id: "one", role: "assistant", text: "Your workspace is ready" }],
        muted: false,
        onToggleMute: fn(),
        onInterrupt: fn(),
        onEnd: fn(),
    },
    globals: { theme: "light" }
}
```

### DarkTheme

```tsx
{
    args: {
        mode: "speaking",
        amplitude: 0.5,
        transcript: [{ id: "one", role: "assistant", text: "Your workspace is ready" }],
        muted: false,
        onToggleMute: fn(),
        onInterrupt: fn(),
        onEnd: fn(),
    },
    globals: { theme: "dark" }
}
```
