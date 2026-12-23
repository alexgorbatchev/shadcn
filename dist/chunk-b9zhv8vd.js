import {
  Button2
} from "./chunk-3bh94gze.js";
import {
  Card2,
  CardHeader2,
  CardTitle2,
  CardDescription2,
  CardContent2
} from "./chunk-veybysb9.js";

// src/components/assistant-ui/elements/BackgroundInbox.tsx
import { CheckIcon, Loader2Icon, XIcon } from "lucide-react";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
function BackgroundInbox2({ runs, onCollect, ...props }) {
  const ready = runs.filter((run) => run.state === "ready").length;
  const running = runs.filter((run) => run.state === "running").length;
  return /* @__PURE__ */ jsxs(Card2, {
    "data-testid": "BackgroundInbox",
    className: "w-full max-w-sm",
    ...props,
    children: [
      /* @__PURE__ */ jsxs(CardHeader2, {
        children: [
          /* @__PURE__ */ jsx(CardTitle2, {
            children: "Running elsewhere"
          }),
          /* @__PURE__ */ jsx(CardDescription2, {
            children: ready > 0 ? `${ready} ready` : `${running} in flight`
          })
        ]
      }),
      /* @__PURE__ */ jsx(CardContent2, {
        className: "flex flex-col gap-control-gap",
        children: runs.map((run) => {
          const content = /* @__PURE__ */ jsxs(Fragment, {
            children: [
              run.state === "running" ? /* @__PURE__ */ jsx(Loader2Icon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0 animate-spin motion-reduce:animate-none"
              }) : run.state === "failed" ? /* @__PURE__ */ jsx(XIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0 text-destructive"
              }) : /* @__PURE__ */ jsx(CheckIcon, {
                "aria-hidden": "true",
                className: "size-4 shrink-0 text-success"
              }),
              /* @__PURE__ */ jsxs("span", {
                className: "flex min-w-0 flex-1 flex-col gap-control-gap",
                children: [
                  /* @__PURE__ */ jsx("span", {
                    className: "truncate",
                    children: run.title
                  }),
                  run.summary && /* @__PURE__ */ jsx("span", {
                    className: "truncate text-sm text-muted-foreground",
                    children: run.summary
                  })
                ]
              }),
              /* @__PURE__ */ jsx("span", {
                className: "shrink-0 text-sm text-muted-foreground tabular-nums",
                children: run.elapsed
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
            className: "flex items-center gap-control-gap py-control-y",
            children: content
          }, run.id);
        })
      })
    ]
  });
}

export { BackgroundInbox2 };
