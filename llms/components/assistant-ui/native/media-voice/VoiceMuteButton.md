# VoiceMuteButton

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceMuteButton
Source: src/components/stories/assistant-ui/native/media-voice/VoiceMuteButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/media-voice/VoiceMuteButton.stories.tsx)

## Public imports

```tsx
import { VoiceMuteButton } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-mute-button";
import { VoiceStatusDot } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-status-dot";
```

## Default component

```tsx
VoiceMuteButton
```

## Default render

```tsx
() => (<NativeVoiceFixture>
      <VoiceMuteButton />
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

### Inactive

```tsx
{}
```
