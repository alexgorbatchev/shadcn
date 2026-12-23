# AudioPlayer

AudioPlayer plays an audio file with a seek bar and its position. Import it from the package root; `@alexgorbatchev/shadcn/assistant-ui/audio-player` exports the same component. Starting one pauses any other AudioPlayer or AudioClipButton on the page. A file that fails to load and playback the browser blocked each say so, and pressing play tries again. Pass `captions`, a WebVTT URL, when there is a transcript. For a short clip in a row or a list, use AudioClipButton.

Story: @alexgorbatchev/shadcn/components/media/AudioPlayer
Source: src/components/stories/media/AudioPlayer.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/media/AudioPlayer.stories.tsx)

## Public imports

```tsx
import { AudioPlayer } from "@alexgorbatchev/shadcn";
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
