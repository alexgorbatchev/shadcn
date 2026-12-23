import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  ShimmerLabel2
} from "./chunk-2h77j0vd.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";
import {
  formatMediaDuration
} from "./chunk-paecwede.js";

// src/components/assistant-ui/elements/ComposerVoice.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ComposerVoice2({ recording, seconds, audioLevels = [], ...props }) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ComposerVoice",
    "data-slot": "composer-voice",
    "data-recording": recording || undefined,
    className: cn2("flex min-h-11 items-center gap-3 ps-3"),
    ...props,
    children: [
      recording && /* @__PURE__ */ jsx("span", {
        "aria-hidden": true,
        className: "size-1.5 animate-pulse rounded-full bg-primary bg-primary"
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex h-6 items-center gap-[3px]",
        "aria-hidden": true,
        children: audioLevels.map((level, index) => /* @__PURE__ */ jsx("span", {
          "data-testid": "ComposerVoice--audio-level",
          className: cn2("w-0.5 rounded-full transition-[height,background-color] duration-150 motion-reduce:transition-none", recording ? "bg-foreground/50" : "bg-foreground/25"),
          style: { height: recording ? 3 + clamp(level, 0, 1) * 15 : 3 }
        }, index))
      }),
      recording ? /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground tabular-nums"),
        children: formatMediaDuration(seconds)
      }) : /* @__PURE__ */ jsx(ShimmerLabel2, {
        role: "status",
        children: "Transcribing"
      })
    ]
  });
}

export { ComposerVoice2 };
