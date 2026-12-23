# AudioClipButton

AudioClipButton plays a short clip and stops it again, for rows and lists. Nothing is requested before the first press. `src` is a URL, or a function that returns a URL or a `Blob` for audio behind an authenticated API; what it returns is kept, and a failure is retried by pressing again. Starting a clip stops any other AudioClipButton or AudioPlayer on the page. An audio element of your own joins in by calling `claimAudioPlayback(event.currentTarget)` from its `onPlay`. `label` completes the accessible name ("Play clip of Voice 2"); `text` shows a label beside the icon. `startMs` with `durationMs` plays a stretch of a longer file. When audio can no longer be had at all, render text in place of the button.

Story: @alexgorbatchev/shadcn/components/media/AudioClipButton
Source: src/components/stories/media/AudioClipButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/main/src/components/stories/media/AudioClipButton.stories.tsx)

## Public imports

```tsx
import { AudioClipButton } from "@alexgorbatchev/shadcn";
```

## Default component

```tsx
AudioClipButton
```

## Default args

```tsx
{ src: audio, label: "clip of Voice 2", durationMs: 3000 }
```

## Examples

Storybook CSF excerpts. Default args and render apply unless overridden. Local helpers, fixtures, decorators, and providers may be required; these are reference excerpts, not standalone consumer modules. Interaction tests are omitted.

### IconOnly

```tsx
{
    args: { showDuration: true }
}
```

### WithText

```tsx
{
    args: { label: "sample of Blair", text: "sample" }
}
```

### Loading

```tsx
{
    args: { src: () => new Promise<never>(() => { }), text: "sample", label: "sample of Blair" }
}
```

### LoadFailure

```tsx
{
    args: { src: fn(() => Promise.reject(new Error("offline"))) }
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
