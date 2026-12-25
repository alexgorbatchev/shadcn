# ComposerVoice

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/composer/ComposerVoice
Source: src/components/stories/assistant-ui/elements/composer/ComposerVoice.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.263/src/components/stories/assistant-ui/elements/composer/ComposerVoice.stories.tsx)

## Public imports

```tsx
import { ComposerVoice } from "@alexgorbatchev/shadcn/assistant-ui/composer-voice";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  recording: boolean;
  seconds: number;
  audioLevels?: readonly number[];
}
```

## Default component

```tsx
ComposerVoice
```

## Default args

```tsx
{ recording: true, seconds: 7, audioLevels: fixture_composerAudioLevels }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Recording

```tsx
{}
```

### LongRecording

```tsx
{
    args: { seconds: 125 }
}
```

### WithoutSamples

```tsx
{
    args: { audioLevels: undefined }
}
```

### Transcribing

```tsx
{
    args: { recording: false }
}
```
