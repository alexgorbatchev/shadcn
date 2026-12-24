import type { JSX } from "react";
import { useEffect, useRef, useState, type ComponentProps } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";
import { useAnalyticsCallback } from "../hooks/useAnalyticsCallback.js";
import { useMediaDuration } from "../hooks/useMediaDuration.js";
import { cn } from "../utils/cn.js";
import { claimAudioPlayback } from "../utils/claimAudioPlayback.js";
import { formatMediaDuration } from "../utils/formatMediaDuration.js";
import { isPlaybackBlocked } from "../utils/isPlaybackBlocked.js";
import { Button } from "./Button.js";
import { Slider } from "./Slider.js";

export interface IAudioPlayerProps extends Omit<Omit<ComponentProps<"div">, "children">, "className" | "style"> {
  src: string;
  title?: string | undefined;
  artwork?: string | undefined;
  /** The length to show until the file's own is known. */
  durationMs?: number | undefined;
  /** The URL of a WebVTT captions track, for assistive technology and the media session. */
  captions?: string | undefined;
}

type PlaybackProblem = "blocked" | "failed";
interface IPlayback {
  src: string;
  currentTime: number;
  playing: boolean;
  problem: PlaybackProblem | null;
}

const PROBLEM_MESSAGES: Record<PlaybackProblem, string> = {
  blocked: "The browser blocked playback. Press play again.",
  failed: "Couldn't load the audio. Press play to try again.",
};

/**
 * An audio file with play, pause, and a seek bar. Starting it pauses any other AudioPlayer or AudioClipButton on the
 * page. For a short clip in a row or a list, use AudioClipButton.
 */
export function AudioPlayer({ src, title, artwork, durationMs, captions, ...props }: IAudioPlayerProps): JSX.Element {
  const audioRef = useRef<HTMLAudioElement>(null);
  const initialPlayback: IPlayback = { src, currentTime: 0, playing: false, problem: null };
  const [playback, setPlayback] = useState(initialPlayback);
  const { duration, setDurationFromMetadata } = useMediaDuration(audioRef, src, durationMs);
  const { currentTime, playing, problem } = playback.src === src ? playback : initialPlayback;
  const hasFailed = problem === "failed";
  const update = (patch: Partial<Omit<IPlayback, "src">>) =>
    setPlayback((current) => ({ ...(current.src === src ? current : initialPlayback), ...patch }));
  const trackSeek = useAnalyticsCallback<[number, object]>("AudioPlayer", undefined, { name: "ui.commit" }, undefined);
  const displayTitle = title ?? "Audio";
  const playbackLabel = title ? ` ${title}` : " audio";
  const durationLabel = duration === undefined ? "--:--" : formatMediaDuration(duration);
  useEffect(() => {
    if (audioRef.current?.error) {
      setPlayback({ src, currentTime: 0, playing: false, problem: "failed" });
    }
  }, [src]);
  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      update({ playing: false });
      return;
    }
    if (hasFailed) {
      // A failed element stays failed until it loads again, which would also lose the position.
      audio.load();
      audio.currentTime = currentTime;
      update({ problem: null });
    }
    void audio.play().then(
      () => update({ playing: true, problem: null }),
      (error: unknown) => {
        if (audio.error) update({ problem: "failed", playing: false });
        else update({ problem: isPlaybackBlocked(error) ? "blocked" : null, playing: false });
      },
    );
  };
  return (
    <div
      data-testid="AudioPlayer"
      data-slot="audio-player"
      className="flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border border-frame-edge bg-card p-3 text-card-foreground shadow-frame"
      {...props}
    >
      {artwork ? <img src={artwork} alt="" className="size-10 shrink-0 rounded-lg object-cover" /> : null}
      <Button
        variant="default"
        type="button"
        aria-label={`${playing ? "Pause" : "Play"}${playbackLabel}`}
        onClick={togglePlayback}
        size="icon"
      >
        {playing ? <PauseIcon aria-hidden="true" /> : <PlayIcon aria-hidden="true" />}
      </Button>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className="truncate text-base font-medium">{displayTitle}</span>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <div className="min-w-0 flex-[1_1_8rem]">
            <Slider
              analytics={false}
              // Until the length is known the thumb rests at the start of a one-second range.
              max={duration ?? 1}
              step={0.1}
              value={Math.min(currentTime, duration ?? 0)}
              getAriaLabel={() => "Seek"}
              getAriaValueText={() => `${formatMediaDuration(currentTime)} of ${durationLabel}`}
              disabled={hasFailed || !duration}
              onValueCommitted={trackSeek}
              onValueChange={(nextTime) => {
                if (audioRef.current) audioRef.current.currentTime = nextTime;
                update({ currentTime: nextTime });
              }}
            />
          </div>
          <span className="shrink-0 font-mono text-sm whitespace-nowrap text-muted-foreground tabular-nums">
            {formatMediaDuration(currentTime)}&nbsp;/ {durationLabel}
          </span>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        className="hidden"
        onLoadedMetadata={(event) => {
          setDurationFromMetadata(event.currentTarget.duration);
        }}
        onTimeUpdate={(event) => update({ currentTime: event.currentTarget.currentTime })}
        onPlay={(event) => {
          claimAudioPlayback(event.currentTarget);
          update({ playing: true, problem: null });
        }}
        onPause={() => update({ playing: false })}
        onError={() => update({ problem: "failed", playing: false })}
      >
        {captions === undefined ? null : <track kind="captions" default src={captions} />}
      </audio>
      {problem ? (
        <span
          role="alert"
          className={cn("basis-full text-sm", hasFailed ? "text-destructive" : "text-muted-foreground")}
        >
          {PROBLEM_MESSAGES[problem]}
        </span>
      ) : null}
    </div>
  );
}
