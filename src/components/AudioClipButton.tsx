import type { ComponentProps, ReactElement } from "react";
import { useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { PlayIcon, SquareIcon } from "lucide-react";
import { useObjectURL } from "../hooks/useObjectURL.js";
import { claimAudioPlayback } from "../utils/claimAudioPlayback.js";
import { formatMediaDuration } from "../utils/formatMediaDuration.js";
import { isPlaybackBlocked } from "../utils/isPlaybackBlocked.js";
import { Button } from "./Button.js";
import { Spinner } from "./Spinner.js";
import { Text } from "./Text.js";

/** Gets a clip's URL or its bytes, such as through an authenticated API client. */
type AudioClipLoader = () => Promise<string | Blob>;
type AudioClipErrorMessage = string | ((error: unknown) => string);
type AudioClipPhase = "idle" | "loading" | "playing" | "blocked" | "failed";

interface IAudioClipButtonProps extends Pick<
  ComponentProps<typeof Button>,
  "variant" | "size" | "density" | "disabled" | "analytics" | "id"
> {
  /**
   * The clip's URL, or a function that gets it. Nothing is requested before the first press. What the function returns
   * is kept while the button is mounted, and a failed one runs again on the next press.
   */
  src: string | AudioClipLoader;
  /** What plays, completing the button's accessible name: "clip of Voice 2" is read as "Play clip of Voice 2". */
  label: string;
  /** Shows "Play" and this beside the icon, such as "sample". The icon stands alone without it. */
  text?: string | undefined;
  /** Plays only the stretch that starts here and lasts `durationMs`, for a clip inside a longer file. */
  startMs?: number | undefined;
  /** The clip's length. */
  durationMs?: number | undefined;
  /** Shows `durationMs` after the button. */
  showDuration?: boolean;
  /** The URL of a WebVTT captions track, for assistive technology and the media session. */
  captions?: string | undefined;
  /** Replaces the message shown when the clip cannot be loaded or played. */
  errorMessage?: AudioClipErrorMessage | undefined;
}

interface IAudioClipStatus {
  /** The URL this status belongs to; `null` for a loader, which has no identity to compare. */
  url: string | null;
  phase: AudioClipPhase;
  error?: unknown;
}

const BLOCKED_MESSAGE = "The browser blocked playback. Press play again.";
const DEFAULT_ERROR_MESSAGE = "Couldn't load the audio. Press play to try again.";

/**
 * Plays a short audio clip and stops it again, for rows and lists. Starting one stops any other AudioClipButton or
 * AudioPlayer on the page. For a long recording that needs seeking, use AudioPlayer.
 */
function AudioClipButton({
  src,
  label,
  text,
  startMs,
  durationMs,
  showDuration = false,
  captions,
  errorMessage = DEFAULT_ERROR_MESSAGE,
  variant = "outline",
  size,
  ...props
}: IAudioClipButtonProps): ReactElement {
  const ownUrl = typeof src === "string" ? src : null;
  const [status, setStatus] = useState<IAudioClipStatus>({ url: ownUrl, phase: "idle" });
  const [loaded, setLoaded] = useState<string | Blob | null>(null);
  const loadedUrl = useObjectURL(loaded instanceof Blob ? loaded : null);
  const pressCountRef = useRef(0);

  const { phase, error } = status.url === ownUrl ? status : { phase: "idle", error: undefined };
  const isActive = phase === "loading" || phase === "playing";
  const url = ownUrl ?? (typeof loaded === "string" ? loaded : loadedUrl);
  const enter = (next: AudioClipPhase, cause?: unknown): void => setStatus({ url: ownUrl, phase: next, error: cause });

  const load = async (getClip: AudioClipLoader): Promise<void> => {
    const press = pressCountRef.current;
    try {
      setLoaded(await getClip());
    } catch (cause) {
      // Stopped, or stopped and pressed again, while it loaded.
      if (press === pressCountRef.current) enter("failed", cause);
    }
  };
  const press = (): void => {
    pressCountRef.current += 1;
    if (isActive) {
      enter("idle");
      return;
    }
    enter("loading");
    if (typeof src === "function" && loaded === null) void load(src);
  };

  const action = isActive ? "Stop" : "Play";
  const iconPosition = text === undefined ? undefined : "inline-start";
  return (
    <span
      data-slot="audio-clip-button"
      data-testid="AudioClipButton"
      className="inline-flex max-w-full flex-wrap items-center gap-2"
    >
      <Button
        type="button"
        variant={variant}
        size={size ?? (text === undefined ? "icon" : "default")}
        aria-label={`${action} ${label}`}
        aria-busy={phase === "loading" || undefined}
        onClick={press}
        {...props}
      >
        {phase === "loading" ? <Spinner aria-hidden="true" data-icon={iconPosition} /> : null}
        {phase === "playing" ? <SquareIcon aria-hidden="true" data-icon={iconPosition} /> : null}
        {isActive ? null : <PlayIcon aria-hidden="true" data-icon={iconPosition} />}
        {text === undefined ? null : `${action} ${text}`}
      </Button>
      {showDuration && durationMs !== undefined ? (
        <Text size="sm" tone="muted" tabular render={<span />}>
          {formatMediaDuration(durationMs / 1000)}
        </Text>
      ) : null}
      {phase === "blocked" ? (
        <Text size="sm" tone="muted" render={<span role="alert" />}>
          {BLOCKED_MESSAGE}
        </Text>
      ) : null}
      {phase === "failed" ? (
        <Text size="sm" tone="destructive" render={<span role="alert" />}>
          {typeof errorMessage === "function" ? errorMessage(error) : errorMessage}
        </Text>
      ) : null}
      {isActive && url !== undefined ? (
        <AudioClip
          key={url}
          url={url}
          startMs={startMs}
          durationMs={durationMs}
          captions={captions}
          onPlaying={() => enter("playing")}
          onStop={() => enter("idle")}
          onBlocked={() => enter("blocked")}
          onFail={(cause) => enter("failed", cause)}
        />
      ) : null}
    </span>
  );
}

interface IAudioClipProps {
  url: string;
  startMs: number | undefined;
  durationMs: number | undefined;
  captions: string | undefined;
  onPlaying: () => void;
  onStop: () => void;
  onBlocked: () => void;
  onFail: (cause: unknown) => void;
}

/** The clip while it plays. It starts when mounted, still inside the press that asked for it when the URL was known. */
function AudioClip({
  url,
  startMs,
  durationMs,
  captions,
  onPlaying,
  onStop,
  onBlocked,
  onFail,
}: IAudioClipProps): ReactElement {
  const audioRef = useRef<HTMLAudioElement>(null);
  const start = useEffectEvent((audio: HTMLAudioElement) => {
    // Before the metadata loads this sets the position playback starts from.
    if (startMs !== undefined) audio.currentTime = startMs / 1000;
    return audio.play();
  });
  const refuse = useEffectEvent((error: unknown) => {
    if (isPlaybackBlocked(error)) onBlocked();
    // Pausing a clip that has not started aborts it, and its pause event reports that.
    else if (!(error instanceof DOMException && error.name === "AbortError")) onFail(error);
  });

  useLayoutEffect(() => {
    const audio = audioRef.current;
    if (audio === null) return undefined;
    let isUnmounted = false;
    start(audio).catch((error: unknown) => {
      if (!isUnmounted) refuse(error);
    });
    return () => {
      isUnmounted = true;
      // An element out of the document goes on playing.
      audio.pause();
    };
  }, []);

  const endMs = startMs === undefined || durationMs === undefined ? undefined : startMs + durationMs;
  return (
    <audio
      ref={audioRef}
      src={url}
      hidden
      data-testid="AudioClip"
      onPlay={(event) => claimAudioPlayback(event.currentTarget)}
      onPlaying={onPlaying}
      onTimeUpdate={(event) => {
        if (endMs !== undefined && event.currentTarget.currentTime * 1000 >= endMs) event.currentTarget.pause();
      }}
      onPause={(event) => {
        // The event arrives late: a strict-mode remount has started the clip again by then.
        if (event.currentTarget.paused) onStop();
      }}
      onError={(event) => onFail(event.currentTarget.error)}
    >
      {captions === undefined ? null : <track kind="captions" default src={captions} />}
    </audio>
  );
}

export { AudioClipButton };
export type { AudioClipErrorMessage, AudioClipLoader, IAudioClipButtonProps };
