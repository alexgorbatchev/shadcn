# VoiceStatusDot

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceStatusDot
Source: src/components/stories/assistant-ui/native/media-voice/VoiceStatusDot.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/assistant-ui/native/media-voice/VoiceStatusDot.stories.tsx)

## Public imports

```tsx
import { VoiceStatusDot } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-status-dot";
```

## Default component

```tsx
VoiceStatusDot
```

## Default render

```tsx
() => (<NativeVoiceFixture>
      <div className="flex items-center gap-2 text-base">
        <VoiceStatusDot />
        <VoiceStateLabel />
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

### ReducedMotion

```tsx
{}
```
