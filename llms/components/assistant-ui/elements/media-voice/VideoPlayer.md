# VideoPlayer

Story: @alexgorbatchev/shadcn/components/assistant-ui/elements/media-voice/VideoPlayer
Source: src/components/stories/assistant-ui/elements/media-voice/VideoPlayer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/assistant-ui/elements/media-voice/VideoPlayer.stories.tsx)

## Public imports

```tsx
import { VideoPlayer } from "@alexgorbatchev/shadcn/assistant-ui/video-player";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  src: string;
  durationMs?: number;
  poster?: string;
  ratio?: "auto" | "16:9" | "4:3" | "1:1" | "9:16";
  title?: string;
}
```

## Default component

```tsx
VideoPlayer
```

## Default args

```tsx
{ src: video, title: "Test pattern" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### NativePlayback

```tsx
{}
```

### Portrait

```tsx
{
    args: { ratio: "9:16", durationMs: 125000 }
}
```
