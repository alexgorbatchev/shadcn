import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-s38pbnez.js";
import {
  paper,
  mono,
  codeScroll,
  codeSurface
} from "./chunk-fw9zexth.js";

// src/components/assistant-ui/elements/CodeRunner.tsx
import { PlayIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function CodeRunner2({
  language,
  code,
  state,
  output,
  durationMs,
  onRun,
  ...props
}) {
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "CodeRunner",
    "data-slot": "code-runner",
    className: cn2(paper, "flex w-full max-w-md flex-col overflow-hidden rounded-md"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2 px-panel-sm py-2",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground min-w-0 flex-1"),
            children: language
          }),
          durationMs !== undefined && state !== "running" && /* @__PURE__ */ jsxs("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: [
              durationMs,
              "ms"
            ]
          }),
          onRun || state === "running" ? /* @__PURE__ */ jsx(Button2, {
            type: "button",
            "aria-label": "Run this snippet",
            onClick: onRun,
            loading: state === "running",
            variant: "ghost",
            size: "icon",
            children: /* @__PURE__ */ jsx(PlayIcon, {
              "aria-hidden": "true"
            })
          }) : null
        ]
      }),
      /* @__PURE__ */ jsx("pre", {
        className: "border-border overflow-x-auto border-t px-panel-sm py-2.5 font-mono text-sm leading-relaxed",
        children: /* @__PURE__ */ jsx("code", {
          className: "text-foreground",
          children: code
        })
      }),
      state !== "idle" && /* @__PURE__ */ jsxs("div", {
        role: "log",
        "aria-label": "Code output",
        className: "border-border fade-in animate-in flex flex-col border-t px-panel-sm py-2.5 duration-300",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: "pb-1 text-sm text-muted-foreground",
            children: "output"
          }),
          /* @__PURE__ */ jsx("div", {
            className: codeScroll,
            children: /* @__PURE__ */ jsx("div", {
              className: cn2(codeSurface, "flex flex-col"),
              children: output.map((line, i) => /* @__PURE__ */ jsx("span", {
                className: cn2("fade-in animate-in fill-mode-both font-mono text-sm leading-relaxed whitespace-pre", state === "error" ? "text-destructive" : "text-foreground"),
                style: { animationDelay: `${i * 80}ms` },
                children: line
              }, `${i}-${line}`))
            })
          }),
          state === "running" && /* @__PURE__ */ jsx("span", {
            "aria-hidden": true,
            className: "bg-foreground/40 h-[1em] w-[2px] animate-pulse rounded-full motion-reduce:animate-none"
          })
        ]
      })
    ]
  });
}

export { CodeRunner2 };
