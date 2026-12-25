# VoiceControl

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceControl
Source: src/components/stories/assistant-ui/native/media-voice/VoiceControl.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/native/media-voice/VoiceControl.stories.tsx)

## Public imports

```tsx
import { VoiceControl } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-control";
```

## Default component

```tsx
VoiceControl
```

## Default render

```tsx
() => (<NativeVoiceFixture>
      <VoiceControl />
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
