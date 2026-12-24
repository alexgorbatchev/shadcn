import {
  useMediaDuration
} from "./chunk-paeyt5gz.js";
import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Button2
} from "./chunk-9dt4nref.js";
import {
  Slider2
} from "./chunk-efjw8scb.js";
import {
  formatMediaDuration
} from "./chunk-paecwede.js";
import {
  useAnalyticsCallback
} from "./chunk-5mydsjp3.js";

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

// src/components/AudioPlayer.tsx
import { jsx, jsxs } from "react/jsx-runtime";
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
  const trackSeek = useAnalyticsCallback("AudioPlayer", undefined, { name: "ui.commit" }, undefined);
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
      artwork ? /* @__PURE__ */ jsx("img", {
        src: artwork,
        alt: "",
        className: "size-10 shrink-0 rounded-lg object-cover"
      }) : null,
      /* @__PURE__ */ jsx(Button2, {
        variant: "default",
        type: "button",
        "aria-label": `${playing ? "Pause" : "Play"}${playbackLabel}`,
        onClick: togglePlayback,
        size: "icon",
        children: playing ? /* @__PURE__ */ jsx(PauseIcon, {
          "aria-hidden": "true"
        }) : /* @__PURE__ */ jsx(PlayIcon, {
          "aria-hidden": "true"
        })
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex min-w-0 flex-1 flex-col gap-1.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "truncate text-base font-medium",
            children: displayTitle
          }),
          /* @__PURE__ */ jsxs("div", {
            className: "flex flex-wrap items-center gap-x-3 gap-y-1.5",
            children: [
              /* @__PURE__ */ jsx("div", {
                className: "min-w-0 flex-[1_1_8rem]",
                children: /* @__PURE__ */ jsx(Slider2, {
                  analytics: false,
                  max: duration ?? 1,
                  step: 0.1,
                  value: Math.min(currentTime, duration ?? 0),
                  getAriaLabel: () => "Seek",
                  getAriaValueText: () => `${formatMediaDuration(currentTime)} of ${durationLabel}`,
                  disabled: hasFailed || !duration,
                  onValueCommitted: trackSeek,
                  onValueChange: (nextTime) => {
                    if (audioRef.current)
                      audioRef.current.currentTime = nextTime;
                    update({ currentTime: nextTime });
                  }
                })
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "shrink-0 font-mono text-sm whitespace-nowrap text-muted-foreground tabular-nums",
                children: [
                  formatMediaDuration(currentTime),
                  " / ",
                  durationLabel
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx("audio", {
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
        children: captions === undefined ? null : /* @__PURE__ */ jsx("track", {
          kind: "captions",
          default: true,
          src: captions
        })
      }),
      problem ? /* @__PURE__ */ jsx("span", {
        role: "alert",
        className: cn2("basis-full text-sm", hasFailed ? "text-destructive" : "text-muted-foreground"),
        children: PROBLEM_MESSAGES[problem]
      }) : null
    ]
  });
}

export { claimAudioPlayback2, isPlaybackBlocked, AudioPlayer2 };
