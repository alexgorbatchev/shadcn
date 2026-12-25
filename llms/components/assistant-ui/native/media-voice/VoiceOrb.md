# VoiceOrb

Story: @alexgorbatchev/shadcn/components/assistant-ui/native/media-voice/VoiceOrb
Source: src/components/stories/assistant-ui/native/media-voice/VoiceOrb.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/assistant-ui/native/media-voice/VoiceOrb.stories.tsx)

## Public imports

```tsx
import { VoiceOrb } from "@alexgorbatchev/shadcn/assistant-ui/native/voice-orb";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  state?: VoiceOrbState;
  variant?: VoiceOrbVariant;
}
```

## Default component

```tsx
VoiceOrb
```

## Default render

```tsx
(args) => (<NativeVoiceFixture>
      <VoiceOrb {...args}/>
    </NativeVoiceFixture>)
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Default

```tsx
{}
```

### NativeVolume

```tsx
{}
```

### Override

```tsx
{
    args: { state: "muted", variant: "warning" }
}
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
