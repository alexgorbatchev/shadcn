import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Progress2
} from "./chunk-d8a1tb66.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/ReadAloud.tsx
import { PauseIcon, PlayIcon, Volume2Icon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ReadAloud2({
  words,
  spokenIndex,
  playing,
  rate,
  elapsed,
  duration,
  onToggle,
  onRateChange,
  className,
  ...props
}) {
  const progress = pct(spokenIndex, words.length);
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ReadAloud",
    "data-slot": "read-aloud",
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-3.5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: "text-base leading-relaxed",
        children: words.map((word, i) => /* @__PURE__ */ jsxs("span", {
          className: cn2("transition-colors duration-200 motion-reduce:transition-none", i < spokenIndex ? "text-muted-foreground" : i === spokenIndex ? "text-foreground rounded bg-primary/12 bg-primary/15" : "text-muted-foreground"),
          children: [
            word,
            " "
          ]
        }, `${i}-${word}`))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": playing ? "Pause" : "Play",
            onClick: onToggle,
            variant: "ghost",
            children: playing ? /* @__PURE__ */ jsx(PauseIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }) : /* @__PURE__ */ jsx(PlayIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          }),
          /* @__PURE__ */ jsx(Progress2, {
            "aria-label": "Read aloud progress",
            value: announced(progress),
            "aria-valuetext": `${elapsed} of ${duration}`
          }),
          /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: [
              elapsed,
              " / ",
              duration
            ]
          }),
          /* @__PURE__ */ jsxs(Button2, {
            type: "button",
            "aria-label": `Playback speed, currently ${rate} times`,
            onClick: onRateChange,
            variant: "ghost",
            children: [
              rate,
              "×"
            ]
          }),
          /* @__PURE__ */ jsx(Volume2Icon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          })
        ]
      })
    ]
  });
}

export { ReadAloud2 };
