import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Progress2
} from "./chunk-tk50g5wd.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  pct,
  announced
} from "./chunk-v8ks0cfq.js";
import {
  card,
  mono
} from "./chunk-fw9zexth.js";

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
    className: cn2(card, "max-w-sm gap-3", className),
    ...props,
    children: [
      /* @__PURE__ */ jsx("p", {
        className: "text-base leading-relaxed",
        children: words.map((word, i) => /* @__PURE__ */ jsxs("span", {
          className: cn2("transition-colors duration-200 motion-reduce:transition-none", i < spokenIndex ? "text-muted-foreground" : i === spokenIndex ? "text-foreground rounded bg-primary/15" : "text-muted-foreground"),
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
            disabled: !onToggle,
            variant: "secondary",
            size: "icon",
            children: playing ? /* @__PURE__ */ jsx(PauseIcon, {
              "aria-hidden": "true"
            }) : /* @__PURE__ */ jsx(PlayIcon, {
              "aria-hidden": "true"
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
            disabled: !onRateChange,
            variant: "secondary",
            children: [
              rate,
              "×"
            ]
          }),
          /* @__PURE__ */ jsx(Volume2Icon, {
            "aria-hidden": "true",
            className: "size-4 shrink-0 text-muted-foreground"
          })
        ]
      })
    ]
  });
}

export { ReadAloud2 };
