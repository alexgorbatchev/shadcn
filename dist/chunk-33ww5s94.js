import {
  AnalyticsButton
} from "./chunk-5fcqm47c.js";
import {
  cn2
} from "./chunk-wz4271k5.js";
import {
  Popover2,
  PopoverTrigger2,
  PopoverContent2
} from "./chunk-w30s75e2.js";
import {
  AgentStatus3
} from "./chunk-w7edgk9h.js";
import {
  TaskStateIcon2
} from "./chunk-zra4m7ec.js";
import {
  TASK_PAGE_SIZE,
  taskStateOf,
  taskLabel,
  taskMeta,
  formatElapsed,
  useTaskElapsed
} from "./chunk-1s7af44v.js";
import {
  summarizeTasks,
  summaryState2,
  summaryLabel2
} from "./chunk-yqs310vg.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/native/TaskTray.tsx
import { useMemo, useState } from "react";
import { useAuiState } from "@assistant-ui/react";
import { ChevronDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var TaskTrayItem = ({ task }) => {
  const state = taskStateOf(task.status, task.isError);
  const meta = taskMeta(task.args);
  const elapsedMs = useTaskElapsed(task.timing, task.status.type === "running" || task.status.type === "requires-action");
  return /* @__PURE__ */ jsxs("li", {
    "data-slot": "aui_task-tray-item",
    "data-state": state,
    className: "flex items-center gap-2.5 rounded-md py-2 pe-2.5 text-sm",
    style: { paddingInlineStart: `${0.625 + task.depth * 0.75}rem` },
    children: [
      /* @__PURE__ */ jsx(TaskStateIcon2, {
        state
      }),
      /* @__PURE__ */ jsx("span", {
        className: "sr-only",
        children: state
      }),
      /* @__PURE__ */ jsx("span", {
        className: "min-w-0 flex-1 truncate",
        children: taskLabel(task.toolName, task.args)
      }),
      meta !== undefined && /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground max-w-24 shrink-0 truncate"),
        children: meta
      }),
      elapsedMs !== undefined && /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground shrink-0 tabular-nums"),
        children: formatElapsed(elapsedMs)
      })
    ]
  });
};
function TaskTray2({ className }) {
  const tasks = useAuiState((s) => s.thread.tasks);
  const summary = useMemo(() => summarizeTasks(tasks), [tasks]);
  const elapsedMs = useTaskElapsed(summary.startedAt === undefined ? undefined : { startedAt: summary.startedAt }, summary.running > 0);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(TASK_PAGE_SIZE);
  const firstTask = tasks[0];
  const listKey = firstTask === undefined ? "" : `${firstTask.messageId}:${firstTask.id}`;
  const [seenListKey, setSeenListKey] = useState(listKey);
  if (seenListKey !== listKey) {
    setSeenListKey(listKey);
    setVisible(TASK_PAGE_SIZE);
  }
  if (summary.total === 0 && open)
    setOpen(false);
  if (summary.total === 0)
    return null;
  const hidden = Math.max(0, tasks.length - visible);
  return /* @__PURE__ */ jsxs(Popover2, {
    open,
    onOpenChange: (next) => {
      setOpen(next);
      if (!next)
        setVisible(TASK_PAGE_SIZE);
    },
    children: [
      /* @__PURE__ */ jsx(PopoverTrigger2, {
        "aria-label": summaryLabel2(summary),
        className: cn2("focus-visible:ring-ring/50 cursor-pointer appearance-none rounded-full border-0 bg-transparent p-0 text-start focus-visible:ring-[3px] focus-visible:outline-none", className),
        children: /* @__PURE__ */ jsx(AgentStatus3, {
          state: summaryState2(summary),
          label: summaryLabel2(summary),
          elapsed: elapsedMs === undefined ? undefined : formatElapsed(elapsedMs),
          endEnhancer: /* @__PURE__ */ jsx(ChevronDownIcon, {
            "aria-hidden": "true",
            className: "size-3.5 shrink-0 transition-transform group-data-open:rotate-180 motion-reduce:transition-none"
          })
        })
      }),
      /* @__PURE__ */ jsx(PopoverContent2, {
        align: "end",
        children: /* @__PURE__ */ jsxs("ul", {
          "data-slot": "aui_task-tray",
          "aria-label": "Tasks",
          className: "flex max-h-80 flex-col overflow-y-auto",
          children: [
            tasks.slice(0, visible).map((task, index) => /* @__PURE__ */ jsx(TaskTrayItem, {
              task
            }, `${index}:${task.id}`)),
            hidden > 0 && /* @__PURE__ */ jsx("li", {
              className: "flex",
              children: /* @__PURE__ */ jsxs(AnalyticsButton, {
                component: "TaskTray",
                type: "button",
                "data-slot": "aui_task-tray-more",
                onClick: () => setVisible((count) => count + TASK_PAGE_SIZE),
                className: "text-muted-foreground hover:text-foreground px-2.5 py-2 text-sm transition-colors",
                children: [
                  "Show ",
                  Math.min(hidden, TASK_PAGE_SIZE),
                  " more"
                ]
              })
            })
          ]
        })
      })
    ]
  });
}

export { TaskTray2 };
