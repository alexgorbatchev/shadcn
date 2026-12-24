import {
  cn2
} from "./chunk-sz57pn6b.js";
import {
  Button2
} from "./chunk-p1sd2xb7.js";
import {
  TASK_PAGE_SIZE,
  taskStateOf
} from "./chunk-1s7af44v.js";
import {
  TaskCard2
} from "./chunk-pmrn4vf5.js";

// src/components/assistant-ui/native/TaskGroup.tsx
import { useAui, useAuiState } from "@assistant-ui/react";
import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { jsx, jsxs } from "react/jsx-runtime";
var KEY_SEPARATOR = String.fromCharCode(31);
var TaskLane = ({ index }) => {
  const aui = useAui();
  const part = useAuiState((s) => s.message.parts[index]);
  if (part?.type !== "tool-call")
    return null;
  const client = aui.message.part({ toolCallId: part.toolCallId });
  return /* @__PURE__ */ jsx(TaskCard2, {
    part: {
      ...part,
      addResult: client.addToolResult,
      resume: client.resumeToolCall,
      respondToApproval: client.respondToToolApproval
    }
  });
};
function TaskGroup2({ group, className }) {
  const [visible, setVisible] = useState(TASK_PAGE_SIZE);
  const { indices, counts } = group;
  const laneKeys = useAuiState((s) => indices.map((index) => {
    const part = s.message.parts[index];
    return part?.type === "tool-call" ? part.toolCallId : String(index);
  }).join(KEY_SEPARATOR)).split(KEY_SEPARATOR);
  const failed = useAuiState((s) => indices.reduce((count, index) => {
    const part = s.message.parts[index];
    return part?.type === "tool-call" && taskStateOf(part.status, part.isError) === "failed" ? count + 1 : count;
  }, 0));
  if (indices.length === 1)
    return /* @__PURE__ */ jsx(TaskLane, {
      index: indices[0]
    });
  const shown = indices.slice(0, visible);
  const hidden = indices.length - shown.length;
  const summary = [
    `${indices.length} tasks`,
    counts.running > 0 && `${counts.running} running`,
    counts.requiresAction > 0 && `${counts.requiresAction} waiting`,
    failed > 0 && `${failed} failed`
  ].filter((entry) => typeof entry === "string");
  return /* @__PURE__ */ jsxs("div", {
    "data-slot": "aui_task-group",
    className: cn2("flex w-full max-w-sm flex-col gap-2", className),
    children: [
      /* @__PURE__ */ jsx("div", {
        "data-slot": "aui_task-group-summary",
        className: "text-muted-foreground px-1 text-sm",
        children: summary.join(" · ")
      }),
      shown.map((index, position) => /* @__PURE__ */ jsx(TaskLane, {
        index
      }, laneKeys[position] ?? index)),
      hidden > 0 && /* @__PURE__ */ jsxs(Button2, {
        variant: "ghost",
        size: "content",
        type: "button",
        "data-slot": "aui_task-group-more",
        onClick: () => setVisible((count) => count + TASK_PAGE_SIZE),
        children: [
          /* @__PURE__ */ jsx(ChevronDownIcon, {
            "aria-hidden": "true",
            "data-icon": "inline-start"
          }),
          "Show ",
          Math.min(hidden, TASK_PAGE_SIZE),
          " more"
        ]
      })
    ]
  });
}

export { TaskGroup2 };
