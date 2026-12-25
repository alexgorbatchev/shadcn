# AudioClipButton

AudioClipButton plays a short clip and stops it again, for rows and lists. Nothing is requested before the first press. `src` is a URL, or a function that returns a URL or a `Blob` for audio behind an authenticated API; what it returns is kept, and a failure is retried by pressing again. Starting a clip stops any other AudioClipButton or AudioPlayer on the page. An audio element of your own joins in by calling `claimAudioPlayback(event.currentTarget)` from its `onPlay`. `label` completes the accessible name ("Play clip of Voice 2"); `text` shows a label beside the icon. `startMs` with `durationMs` plays a stretch of a longer file. When audio can no longer be had at all, render text in place of the button.

Story: @alexgorbatchev/shadcn/components/media/AudioClipButton
Source: src/components/stories/media/AudioClipButton.stories.tsx

[Full source and local helpers](https://github.com/alexgorbatchev/shadcn/blob/v0.0.264/src/components/stories/media/AudioClipButton.stories.tsx)

## Public imports

```tsx
import { AudioClipButton } from "@alexgorbatchev/shadcn";
```

## Component props

Selected props defined by the package. Consult the public TypeScript declarations for inherited props, overloads and type definitions.

```tsx
{
  // What plays, completing the button's accessible name: "clip of Voice 2" is read as "Play clip of Voice 2".
  label: string;
  // The clip's URL, or a function that gets it. Nothing is requested before the first press. What the function returns
  // is kept while the button is mounted, and a failed one runs again on the next press.
  src: string | AudioClipLoader;
  analytics?: false | IAnalyticsOptions;
  // The URL of a WebVTT captions track, for assistive technology and the media session.
  captions?: string;
  density?: Density;
  // The clip's length.
  durationMs?: number;
  // Replaces the message shown when the clip cannot be loaded or played.
  errorMessage?: AudioClipErrorMessage;
  // Shows `durationMs` after the button.
  showDuration?: boolean;
  size?: "default" | "content" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null;
  // Plays only the stretch that starts here and lasts `durationMs`, for a clip inside a longer file.
  startMs?: number;
  // Shows "Play" and this beside the icon, such as "sample". The icon stands alone without it.
  text?: string;
  variant?: "plain" | "pad" | "default" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "link" | null;
}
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
