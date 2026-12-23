import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Button2
} from "./chunk-4je1rgy2.js";
import {
  Progress2
} from "./chunk-d8a1tb66.js";
import {
  clamp,
  take,
  pct,
  progressOf
} from "./chunk-v8ks0cfq.js";
import {
  paper,
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/utils/formatJobElapsed.ts
function formatJobElapsed(elapsedMs) {
  const seconds = Math.max(0, Math.round(Number.isFinite(elapsedMs) ? elapsedMs / 1000 : 0));
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return {
    dateTime: `PT${seconds}S`,
    label: minutes === 0 ? `${seconds}s` : remainder === 0 ? `${minutes}m` : `${minutes}m ${remainder}s`
  };
}

// src/components/assistant-ui/elements/JobProgress.tsx
import { CheckIcon, CircleAlertIcon, CircleSlashIcon, Loader2Icon, XIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
function JobProgress2({
  title,
  stages,
  stageIndex,
  stageProgress,
  eta,
  onCancel,
  outcome,
  elapsedMs,
  ...props
}) {
  const stage = progressOf(stageIndex, stages.length);
  const progress = clamp(stageProgress, 0, 1);
  const totalWeight = stages.reduce((sum, item) => sum + item.weight, 0) || 1;
  const completed = take(stages, stage).reduce((sum, item) => sum + item.weight, 0);
  const current = stages[stage];
  const overall = pct(completed + (current ? current.weight * progress : 0), totalWeight);
  const finished = stage >= stages.length;
  const running = !finished && outcome === undefined;
  const state = outcome?.status ?? (finished ? "done" : "running");
  const elapsed = !running && elapsedMs !== undefined ? formatJobElapsed(elapsedMs) : undefined;
  const statusWord = outcome?.status === "success" ? "done" : outcome?.status ?? "done";
  const announcement = outcome ? `Job ${outcome.status === "success" ? "done" : outcome.status === "partial" ? "partly done" : outcome.status}` : current ? `Current stage: ${current.name}` : finished ? "Job done" : "Job running";
  const progressPercent = outcome?.status === "success" ? 100 : overall;
  return /* @__PURE__ */ jsxs("div", {
    "data-testid": "JobProgress",
    "data-slot": "job-progress",
    "data-state": state,
    className: cn2(paper, "flex w-full max-w-sm flex-col gap-3 rounded-md p-4"),
    ...props,
    children: [
      /* @__PURE__ */ jsxs("div", {
        className: "flex items-center gap-2.5",
        children: [
          outcome?.status === "partial" ? /* @__PURE__ */ jsx(CircleAlertIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }) : outcome?.status === "failed" ? /* @__PURE__ */ jsx(XIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-destructive")
          }) : outcome?.status === "cancelled" ? /* @__PURE__ */ jsx(CircleSlashIcon, {
            "aria-hidden": "true",
            className: cn2("size-4")
          }) : !running ? /* @__PURE__ */ jsx(CheckIcon, {
            "aria-hidden": "true",
            className: cn2("size-4", "text-success")
          }) : /* @__PURE__ */ jsx(Loader2Icon, {
            "aria-hidden": "true",
            className: cn2("size-4", "animate-spin motion-reduce:animate-none")
          }),
          /* @__PURE__ */ jsx("span", {
            className: "min-w-0 flex-1 truncate text-base font-medium",
            children: title
          }),
          /* @__PURE__ */ jsx("span", {
            className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
            children: elapsed ? /* @__PURE__ */ jsx("time", {
              dateTime: elapsed.dateTime,
              children: elapsed.label
            }) : !running ? statusWord : eta
          }),
          running && onCancel ? /* @__PURE__ */ jsx(Button2, {
            variant: "ghost",
            "aria-label": "Cancel the job",
            onClick: onCancel,
            size: "icon",
            children: /* @__PURE__ */ jsx(XIcon, {
              "aria-hidden": "true",
              "data-icon": "inline-start"
            })
          }) : null
        ]
      }),
      /* @__PURE__ */ jsx(Progress2, {
        "aria-label": `${title} progress`,
        value: progressPercent,
        tone: outcome?.status === "partial" ? "warning" : outcome?.status === "failed" ? "destructive" : outcome?.status === "cancelled" ? "muted" : !running ? "success" : "primary"
      }),
      /* @__PURE__ */ jsxs("div", {
        className: "flex flex-col gap-0.5",
        children: [
          /* @__PURE__ */ jsx("div", {
            className: "flex flex-wrap gap-x-3 gap-y-1",
            children: stages.map((item, i) => /* @__PURE__ */ jsx("span", {
              className: cn2(mono, i === stage ? "text-foreground/90" : "text-muted-foreground"),
              children: item.name
            }, item.name))
          }),
          current?.description ? /* @__PURE__ */ jsx("p", {
            className: "text-muted-foreground text-sm leading-4 break-words",
            children: current.description
          }) : null
        ]
      }),
      outcome?.summary ? /* @__PURE__ */ jsx("p", {
        className: "text-foreground/60 text-base leading-snug break-words",
        children: outcome.summary
      }) : null,
      /* @__PURE__ */ jsx("span", {
        className: "sr-only",
        role: "status",
        children: announcement
      })
    ]
  });
}

export { JobProgress2 };
