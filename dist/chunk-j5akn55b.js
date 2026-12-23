import {
  useMediaDuration
} from "./chunk-paeyt5gz.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  useAnalyticsInput
} from "./chunk-7jpsybag.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  formatMediaDuration
} from "./chunk-paecwede.js";

// src/utils/claimAudioPlayback.ts
var playing;
function claimAudioPlayback2(media) {
  const previous = playing?.deref();
  playing = new WeakRef(media);
  if (previous !== media)
    previous?.pause();
}

// src/components/AudioPlayer.tsx
import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

// src/utils/isPlaybackBlocked.ts
function isPlaybackBlocked(error) {
  return error instanceof DOMException && error.name === "NotAllowedError";
}

// src/components/analytics/AnalyticsInput.tsx
import { jsx } from "react/jsx-runtime";
function AnalyticsInput({ component, analytics, ...props }) {
  const handlers = useAnalyticsInput(component, analytics, props);
  return /* @__PURE__ */ jsx("input", {
    ...props,
    ...handlers
  });
}

// src/components/AudioPlayer.tsx
import { jsx as jsx2, jsxs } from "react/jsx-runtime";
var PROBLEM_MESSAGES = {
  blocked: "The browser blocked playback. Press play again.",
  failed: "Couldn't load the audio. Press play to try again."
};
function AudioPlayer2({ src, title, artwork, durationMs, captions, ...props }) {
  const audioRef = useRef(null);
  const initialPlayback = { src, currentTime: 0, playing: false, problem: null };
  const [playback, setPlayback] = useState(initialPlayback);
  const { duration, setDurationFromMetadata } = useMediaDuration(audioRef, src, durationMs);
  const { currentTime, playing, problem } = playback.src === src ? playback : initialPlayback;
  const hasFailed = problem === "failed";
  const update = (patch) => setPlayback((current) => ({ ...current.src === src ? current : initialPlayback, ...patch }));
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
    if (!audio)
      return;
    if (playing) {
      audio.pause();
      update({ playing: false });
      return;
    }
    if (hasFailed) {
      audio.load();
      audio.currentTime = currentTime;
      update({ problem: null });
    }
    audio.play().then(() => update({ playing: true, problem: null }), (error) => {
      if (audio.error)
        update({ problem: "failed", playing: false });
      else
        update({ problem: isPlaybackBlocked(error) ? "blocked" : null, playing: false });
    });
  };
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "AudioPlayer",
    "data-slot": "audio-player",
    className: "flex w-full max-w-md flex-wrap items-center gap-3 rounded-md border border-frame-edge bg-card p-3 text-card-foreground shadow-frame",
    ...props,
    children: [
      artwork ? /* @__PURE__ */ jsx2("img", {
        src: artwork,
        alt: "",
        className: "size-10 shrink-0 rounded-lg object-cover"
      }) : null,
      /* @__PURE__ */ jsx2(Button2, {
        variant: "default",
        type: "button",
        "aria-label": `${playing ? "Pause" : "Play"}${playbackLabel}`,
        onClick: togglePlayback,
        size: "icon",
        children: playing ? /* @__PURE__ */ jsx2(PauseIcon, {
          "aria-hidden": "true",
          "data-icon": "inline-start"
        }) : /* @__PURE__ */ jsx2(PlayIcon, {
          "aria-hidden": "true",
          "data-icon": "inline-start"
        })
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 grow basis-16 flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsx2("span", {
            className: "truncate text-base font-medium",
            children: displayTitle
          }),
          /* @__PURE__ */ jsx2(AnalyticsInput, {
            component: "AudioPlayer",
            type: "range",
            min: 0,
            max: duration ?? 0,
            step: 0.1,
            value: Math.min(currentTime, duration ?? 0),
            "aria-label": "Seek",
            "aria-valuetext": `${formatMediaDuration(currentTime)} of ${durationLabel}`,
            disabled: hasFailed,
            onChange: (event) => {
              const nextTime = Number(event.currentTarget.value);
              if (!Number.isFinite(nextTime))
                return;
              const resolvedTime = Math.min(nextTime, duration ?? nextTime);
              if (audioRef.current)
                audioRef.current.currentTime = resolvedTime;
              update({ currentTime: resolvedTime });
            },
            className: "accent-foreground w-full cursor-pointer disabled:cursor-default"
          })
        ]
      }),
      /* @__PURE__ */ jsxs("span", {
        className: "shrink-0 font-mono text-sm whitespace-nowrap text-muted-foreground tabular-nums",
        children: [
          formatMediaDuration(currentTime),
          " / ",
          durationLabel
        ]
      }),
      /* @__PURE__ */ jsx2("audio", {
        ref: audioRef,
        src,
        preload: "metadata",
        className: "hidden",
        onLoadedMetadata: (event) => {
          setDurationFromMetadata(event.currentTarget.duration);
        },
        onTimeUpdate: (event) => update({ currentTime: event.currentTarget.currentTime }),
        onPlay: (event) => {
          claimAudioPlayback2(event.currentTarget);
          update({ playing: true, problem: null });
        },
        onPause: () => update({ playing: false }),
        onError: () => update({ problem: "failed", playing: false }),
        children: captions === undefined ? null : /* @__PURE__ */ jsx2("track", {
          kind: "captions",
          default: true,
          src: captions
        })
      }),
      problem ? /* @__PURE__ */ jsx2("span", {
        role: "alert",
        className: cn2("basis-full text-sm", hasFailed ? "text-destructive" : "text-muted-foreground"),
        children: PROBLEM_MESSAGES[problem]
      }) : null
    ]
  });
}

export { claimAudioPlayback2, isPlaybackBlocked, AudioPlayer2 };
