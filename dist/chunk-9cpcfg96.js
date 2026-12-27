import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-4qx0c2jr.js";
import {
  IconSlot2
} from "./chunk-fsemjvmp.js";
import {
  TaskStateIcon2
} from "./chunk-jtapdk6e.js";
import {
  card
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/BackgroundInbox.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function BackgroundInbox2({ runs, onCollect, ...props }) {
  const ready = runs.filter((run) => run.state === "ready").length;
  const running = runs.filter((run) => run.state === "running").length;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "BackgroundInbox",
    "data-slot": "background-inbox",
    "data-scroll": "none",
    className: cn2(card, "max-w-sm gap-2"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "text-base font-medium",
            children: "Running elsewhere"
          }),
          /* @__PURE__ */ jsx("span", {
            className: "text-sm text-muted-foreground",
            children: ready > 0 ? `${ready} ready` : `${running} in flight`
          })
        ]
      }),
      /* @__PURE__ */ jsx("div", {
        className: "flex flex-col gap-control-gap",
        children: runs.map((run) => {
          const content = /* @__PURE__ */ jsxs("span", {
            className: "flex w-full min-w-0 items-start gap-2",
            children: [
              /* @__PURE__ */ jsx(IconSlot2, {
                text: "base",
                children: /* @__PURE__ */ jsx(TaskStateIcon2, {
                  state: run.state === "running" ? "working" : run.state === "failed" ? "failed" : "done"
                })
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "flex min-w-0 flex-1 flex-col gap-0.5",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "truncate text-base",
                    children: run.title
                  }),
                  run.summary && /* @__PURE__ */ jsx("span", {
                    className: "truncate text-sm font-normal text-muted-foreground",
                    children: run.summary
                  })
                ]
              }),
              /* @__PURE__ */ jsx(IconSlot2, {
                text: "base",
                className: "w-auto",
                children: /* @__PURE__ */ jsx("span", {
                  className: "text-sm font-normal text-muted-foreground tabular-nums",
                  children: run.elapsed
                })
              })
            ]
          });
          return onCollect ? /* @__PURE__ */ jsx(Button2, {
            fullWidth: true,
            align: "start",
            size: "content",
            variant: "ghost",
            disabled: run.state === "running",
            onClick: () => onCollect(run.id),
            children: content
          }, run.id) : /* @__PURE__ */ jsx("div", {
            className: "py-control-y",
            children: content
          }, run.id);
        })
      })
    ]
  });
}

export { BackgroundInbox2 };
