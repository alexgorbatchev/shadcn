# AudioPlayer

AudioPlayer plays an audio file with a seek bar and its position. Import it from the package root; `@alexgorbatchev/shadcn/assistant-ui/audio-player` exports the same component. Starting one pauses any other AudioPlayer or AudioClipButton on the page. A file that fails to load and playback the browser blocked each say so, and pressing play tries again. Pass `captions`, a WebVTT URL, when there is a transcript. For a short clip in a row or a list, use AudioClipButton.

Story: @alexgorbatchev/shadcn/components/media/AudioPlayer
Source: src/components/stories/media/AudioPlayer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.262/src/components/stories/media/AudioPlayer.stories.tsx)

## Public imports

```tsx
import { AudioPlayer } from "@alexgorbatchev/shadcn/assistant-ui/audio-player";
```

## React example

```tsx
import { AudioPlayer } from "@alexgorbatchev/shadcn/assistant-ui/audio-player";

export function Example() {
  return <AudioPlayer src="data:audio/mpeg;base64,broken" title="Narration" />;
}
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  src: string;
  artwork?: string;
  // The URL of a WebVTT captions track, for assistive technology and the media session.
  captions?: string;
  // The length to show until the file's own is known.
  durationMs?: number;
  title?: string;
}
```

## Default component

```tsx
AudioPlayer
```

## Default args

```tsx
{ src: audio, title: "Narration" }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### Playback

```tsx
{}
```

### LoadFailure

```tsx
{
    args: { src: "data:audio/mpeg;base64,broken" }
}
```

### PlaybackBlocked

```tsx
{
    beforeEach: () => {
        const play = spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new DOMException("play() is not allowed", "NotAllowedError"));
        return () => play.mockRestore();
    }
}
```

### SourceRecovery

```tsx
{
    render: () => <AudioSourceFixture />
}
```
