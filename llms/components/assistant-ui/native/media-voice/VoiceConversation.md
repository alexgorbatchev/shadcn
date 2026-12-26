# VoiceConversation

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceConversation
Source: src/components/stories/assistant-ui/native/media-voice/VoiceConversation.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/media-voice/VoiceConversation.stories.tsx)

## Public imports

```tsx
import { VoiceConversation } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-conversation";
```

## Default component

```tsx
VoiceConversation
```

## Default render

```tsx
() => (<div className="max-w-xs">
      <NativeVoiceFixture>
        <VoiceConversation />
      </NativeVoiceFixture>
    </div>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Conversation

```tsx
{}
```

### FirstTranscriptDuringConnect

```tsx
{}
```

### NewSession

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
