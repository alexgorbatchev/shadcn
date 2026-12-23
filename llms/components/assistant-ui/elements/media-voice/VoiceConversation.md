# VoiceConversation

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/VoiceConversation
Source: src/components/stories/assistant-ui/elements/media-voice/VoiceConversation.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/elements/media-voice/VoiceConversation.stories.tsx)

## Public imports

```tsx
import { VoiceConversation } from "@alexgorbatchev/shadcn/assistant-ui";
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
