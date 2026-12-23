import {
  AnalyticsButton
} from "./chunk-tcefvfr8.js";
import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  clamp
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/VoiceConversation.tsx
import { MicIcon, MicOffIcon, PhoneOffIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var CAPTION = {
  connecting: "Connecting",
  listening: "Listening",
  thinking: "Thinking",
  speaking: "Speaking"
};
var HINT = {
  connecting: "Opening the mic",
  listening: "Listening for you",
  thinking: "Working on it",
  speaking: "Playing the reply"
};
function VoiceConversation3({
  mode,
  amplitude,
  transcript,
  muted,
  onToggleMute,
  onInterrupt,
  onEnd,
  className,
  ...props
}) {
  const level = clamp(amplitude, 0, 1);
  const active = mode === "listening" || mode === "speaking";
  const canInterrupt = mode === "speaking" && onInterrupt !== undefined;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "VoiceConversation",
    "data-slot": "voice-conversation",
    className: cn2(cn2(paper, "flex w-full max-w-xs flex-col items-center gap-4 rounded-md px-5 py-5"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs(AnalyticsButton, {
        component: "VoiceConversation",
        type: "button",
        onClick: onInterrupt,
        disabled: !canInterrupt,
        "aria-label": "Interrupt the assistant",
        className: "relative flex size-24 items-center justify-center rounded-full outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-default",
        children: [
          /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: cn2("absolute size-24 rounded-full transition-[transform,opacity] duration-200 ease-out motion-reduce:transition-none", mode === "speaking" ? "bg-primary/12 bg-primary/15" : "bg-foreground/[0.05]"),
            style: {
              transform: `scale(${active ? 0.72 + level * 0.28 : 0.62})`,
              opacity: active ? 1 : 0.5
            }
          }),
          /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: cn2("absolute size-[68px] rounded-full transition-[transform,opacity] duration-150 ease-out motion-reduce:transition-none", mode === "speaking" ? "bg-primary/20 bg-primary/25" : "bg-foreground/[0.08]"),
            style: {
              transform: `scale(${active ? 0.8 + level * 0.22 : 0.7})`
            }
          }),
          /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: cn2("relative size-10 rounded-full transition-[transform,background-color] duration-150 ease-out motion-reduce:transition-none", mode === "connecting" && "bg-foreground/20 animate-pulse", mode === "listening" && "bg-foreground/80", mode === "thinking" && "bg-foreground/30 animate-pulse", mode === "speaking" && "bg-primary bg-primary"),
            style: { transform: `scale(${active ? 0.9 + level * 0.2 : 0.85})` }
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col items-center gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: CAPTION[mode]
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground"),
            children: muted ? "Mic off" : canInterrupt ? "Tap to interrupt" : HINT[mode]
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex min-h-[72px] w-full flex-col gap-1.5",
        children: transcript.map((turn) => /* @__PURE__ */ jsxs("div", {
          className: "fade-in slide-in-from-bottom-1 animate-in fill-mode-both flex gap-2 text-sm leading-relaxed duration-300",
          children: [
            /* @__PURE__ */ jsx("span", {
              className: cn2(mono, "w-8 shrink-0", turn.role === "user" ? "text-muted-foreground" : "text-primary text-primary"),
              children: turn.role === "user" ? "you" : "ai"
            }),
            /* @__PURE__ */ jsx("span", {
              className: cn2("min-w-0 flex-1 break-words", turn.role === "user" ? "text-muted-foreground" : "text-foreground"),
              children: turn.text
            })
          ]
        }, turn.id))
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2",
        children: [
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": muted ? "Turn the microphone on" : "Turn the microphone off",
            "aria-pressed": muted,
            onClick: onToggleMute,
            disabled: !onToggleMute,
            variant: "ghost",
            children: muted ? /* @__PURE__ */ jsx(MicOffIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            }) : /* @__PURE__ */ jsx(MicIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          }),
          /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "End the call",
            onClick: onEnd,
            disabled: !onEnd,
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(PhoneOffIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          })
        ]
      })
    ]
  });
}

export { VoiceConversation3 };
