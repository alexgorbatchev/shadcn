import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  paper,
  mono,
  codeScroll,
  codeSurface
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/elements/CodeRunner.tsx
import { Loader2Icon, PlayIcon } from "lucide-react";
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
        className: "flex items-center gap-2 px-3.5 py-2",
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
            disabled: state === "running",
            variant: "ghost",
            size: "icon",
            children: state === "running" ? /* @__PURE__ */ jsx(Loader2Icon, {
              "aria-hidden": "true",
              "data-icon": "inline-start",
              className: cn2(state === "running" && "animate-spin motion-reduce:animate-none")
            }) : /* @__PURE__ */ jsx(PlayIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          }) : null
        ]
      }),
      /* @__PURE__ */ jsx("pre", {
        className: "border-foreground/[0.07] overflow-x-auto border-t px-3.5 py-2.5 font-mono text-sm leading-relaxed",
        children: /* @__PURE__ */ jsx("code", {
          className: "text-foreground/75",
          children: code
        })
      }),
      state !== "idle" && /* @__PURE__ */ jsxs("div", {
        role: "log",
        "aria-label": "Code output",
        className: "border-foreground/[0.07] fade-in animate-in flex flex-col border-t px-3.5 py-2.5 duration-300",
        children: [
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground pb-1"),
            children: "output"
          }),
          /* @__PURE__ */ jsx("div", {
            className: codeScroll,
            children: /* @__PURE__ */ jsx("div", {
              className: cn2(codeSurface, "flex flex-col"),
              children: output.map((line, i) => /* @__PURE__ */ jsx("span", {
                className: cn2("fade-in animate-in fill-mode-both font-mono text-sm leading-relaxed whitespace-pre", state === "error" ? "text-destructive text-destructive" : "text-foreground/70"),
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
