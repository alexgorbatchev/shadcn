import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Switch2
} from "./chunk-21q5ay5k.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  card,
  field
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/ScheduleCard.tsx
import { ClockIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function ScheduleCard2({
  name,
  cadence,
  nextRun,
  enabled,
  history,
  onToggle,
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "ScheduleCard",
    "data-slot": "schedule-card",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-3", className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 items-start gap-2.5",
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                text: "base",
                children: /* @__PURE__ */ jsx(ClockIcon, {
                  "aria-hidden": "true",
                  className: "size-4"
                })
              }),
              /* @__PURE__ */ jsxs("div", {
                className: "flex min-w-0 flex-1 flex-col",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "truncate text-base font-medium",
                    children: name
                  }),
                  /* @__PURE__ */ jsx("span", {
                    className: "text-sm text-muted-foreground",
                    children: cadence
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx(Switch2, {
            checked: enabled,
            disabled: !onToggle,
            "aria-label": `${enabled ? "Pause" : "Resume"} ${name}`,
            onCheckedChange: onToggle
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: cn2(field, "flex items-baseline gap-2 rounded-md px-3 py-2", !enabled && "border-dashed"),
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
            children: "next"
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-foreground text-base",
            children: enabled ? nextRun : "paused"
          })
        ]
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-1",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
            children: "recent runs"
          }),
          history.map((run) => /* @__PURE__ */ jsxs("div", {
            className: "flex items-start gap-2",
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                text: "sm",
                children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                  state: run.ok ? "done" : "failed"
                })
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground min-w-0 flex-1 truncate text-sm",
                children: run.at
              }),
              /* @__PURE__ */ jsx("span", {
                className: "shrink-0 text-sm text-muted-foreground",
                children: run.ok ? "ok" : "failed"
              })
            ]
          }, run.id))
        ]
      })
    ]
  });
}

export { ScheduleCard2 };
