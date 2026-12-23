import {
  cn2
} from "./chunk-hfz4zr92.js";
import {
  Switch2
} from "./chunk-33sq1a50.js";
import {
  RowIcon
} from "./chunk-e1zc67xj.js";
import {
  paper,
  field,
  mono
} from "./chunk-4yssm9ne.js";

// src/components/assistant-ui/elements/ScheduleCard.tsx
import { CheckIcon, ClockIcon, XIcon } from "lucide-react";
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
    className: cn2(cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-4"), className),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          /* @__PURE__ */ jsxs("div", {
            className: "flex min-w-0 flex-1 items-start gap-2.5",
            children: [
              /* @__PURE__ */ jsx(RowIcon, {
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
                    className: cn2(mono, "text-muted-foreground"),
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
            className: cn2(mono, "text-muted-foreground"),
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
            className: cn2(mono, "text-muted-foreground"),
            children: "recent runs"
          }),
          history.map((run) => /* @__PURE__ */ jsxs("div", {
            className: "flex items-center gap-2",
            children: [
              run.ok ? /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0"
              }) : /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0 text-destructive"
              }),
              /* @__PURE__ */ jsx("span", {
                className: "text-muted-foreground min-w-0 flex-1 truncate text-sm",
                children: run.at
              }),
              /* @__PURE__ */ jsx("span", {
                className: cn2(mono, "text-muted-foreground shrink-0"),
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
