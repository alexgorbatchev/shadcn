import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  IconSlot2
} from "./chunk-t52zjs20.js";

// src/components/assistant-ui/elements/SpeakerIdentity.tsx
import { BotIcon, UserIcon, WrenchIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var TONE = {
  user: "bg-foreground/[0.06] text-muted-foreground",
  agent: "bg-primary/15 text-primary",
  subagent: "bg-foreground/[0.06] text-muted-foreground",
  tool: "bg-foreground/[0.04] text-muted-foreground"
};
function SpeakerIdentity2({ turns, className, ...props }) {
  return /* @__PURE__ */ jsx("div", {
    "data-testid": "SpeakerIdentity",
    "data-slot": "speaker-identity",
    className: cn2(cn2("flex w-full max-w-sm flex-col gap-3.5"), className),
    ...props,
    children: turns.map((turn) => /* @__PURE__ */ jsxs("div", {
      className: "flex gap-2.5",
      children: [
        /* @__PURE__ */ jsx(IconSlot2, {
          text: "base",
          className: "w-6",
          children: /* @__PURE__ */ jsx("span", {
            className: cn2("flex size-6 shrink-0 items-center justify-center rounded-sm", TONE[turn.kind], turn.kind === "subagent" && "rounded-full"),
            children: turn.kind === "user" ? /* @__PURE__ */ jsx(UserIcon, {
              "aria-hidden": "true",
              className: "size-4"
            }) : turn.kind === "tool" ? /* @__PURE__ */ jsx(WrenchIcon, {
              "aria-hidden": "true",
              className: "size-4"
            }) : /* @__PURE__ */ jsx(BotIcon, {
              "aria-hidden": "true",
              className: "size-4"
            })
          })
        }),
        /* @__PURE__ */ jsxs("div", {
          className: "flex min-w-0 flex-1 flex-col gap-0.5",
          children: [
            /* @__PURE__ */ jsxs("span", {
              className: "flex items-baseline gap-1.5",
              children: [
                /* @__PURE__ */ jsx("span", {
                  className: "text-base font-medium",
                  children: turn.name
                }),
                turn.detail && /* @__PURE__ */ jsx("span", {
                  className: "text-sm text-muted-foreground",
                  children: turn.detail
                })
              ]
            }),
            /* @__PURE__ */ jsx("span", {
              className: "text-muted-foreground text-sm leading-relaxed break-words",
              children: turn.text
            })
          ]
        })
      ]
    }, turn.id))
  });
}

export { SpeakerIdentity2 };
