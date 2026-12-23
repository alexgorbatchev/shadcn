import {
  cn2
} from "./chunk-en44w1pn.js";
import {
  MarkdownText2
} from "./chunk-psyhx2qw.js";
import {
  formatUnknownValue2,
  ToolFallbackError2,
  offersInterruptAction2,
  ToolFallbackApproval2,
  ToolFallback2
} from "./chunk-hw5qg7yw.js";
import {
  TaskCard3
} from "./chunk-2n9nemtg.js";
import {
  taskStateOf,
  taskLabel,
  taskMeta,
  formatElapsed,
  useTaskElapsed
} from "./chunk-1s7af44v.js";
import {
  mono
} from "./chunk-fgmcbtyt.js";

// src/components/assistant-ui/native/TaskCard.tsx
import {
  MessagePrimitive,
  ReadonlyThreadProvider,
  ThreadPrimitive,
  useAuiState
} from "@assistant-ui/react";

// src/components/assistant-ui/utils/isTaskPart.ts
function isTaskPart2(part) {
  return part.type === "tool-call" && part.messages !== undefined;
}

// src/components/assistant-ui/native/TaskCard.tsx
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var ROLE_LABELS = {
  user: "instruction",
  assistant: "agent",
  system: "system"
};
var NestedToolCall = (part) => isTaskPart2(part) ? /* @__PURE__ */ jsx(TaskCard2, {
  part
}) : /* @__PURE__ */ jsx(ToolFallback2, {
  ...part
});
var NestedMessage = () => {
  const role = useAuiState((s) => s.message.role);
  return /* @__PURE__ */ jsxs(MessagePrimitive.Root, {
    "data-slot": "aui_task-transcript-message",
    "data-role": role,
    render: /* @__PURE__ */ jsx("div", {
      className: "flex flex-col gap-1 text-sm leading-relaxed"
    }),
    children: [
      /* @__PURE__ */ jsx("span", {
        className: cn2(mono, "text-muted-foreground"),
        children: ROLE_LABELS[role]
      }),
      /* @__PURE__ */ jsx(MessagePrimitive.Parts, {
        components: { Text: MarkdownText2, tools: { Fallback: NestedToolCall } }
      })
    ]
  });
};
var TaskTranscript = ({ messages }) => /* @__PURE__ */ jsx(ReadonlyThreadProvider, {
  messages,
  children: /* @__PURE__ */ jsx(ThreadPrimitive.Messages, {
    children: () => /* @__PURE__ */ jsx(NestedMessage, {})
  })
});
var TaskResult = ({ result }) => typeof result === "string" ? /* @__PURE__ */ jsx("p", {
  className: "m-0 whitespace-pre-wrap",
  children: result
}) : /* @__PURE__ */ jsx("pre", {
  className: "m-0 overflow-x-auto whitespace-pre-wrap",
  children: formatUnknownValue2(result, 2)
});
function TaskCard2({ part, className }) {
  const elapsedMs = useTaskElapsed(part.timing, part.status.type === "running" || part.status.type === "requires-action");
  const canAnswer = useAuiState((s) => s.thread.capabilities.answerToolCall);
  const messages = part.messages ?? [];
  const showError = part.status.type === "incomplete" && part.status.error !== undefined && part.status.error !== null;
  const result = showError || part.result !== undefined ? /* @__PURE__ */ jsxs(Fragment, {
    children: [
      showError && /* @__PURE__ */ jsx(ToolFallbackError2, {
        status: part.status
      }),
      part.result !== undefined && /* @__PURE__ */ jsx(TaskResult, {
        result: part.result
      })
    ]
  }) : undefined;
  const approvalPending = part.approval == null || part.approval.approved === undefined && part.approval.resolution === undefined;
  const actions = part.status.type === "requires-action" && approvalPending && offersInterruptAction2(part.status, part.approval, part.interrupt) && (canAnswer || part.approval?.prompt) ? /* @__PURE__ */ jsx(ToolFallbackApproval2, {
    status: part.status,
    ...part.approval !== undefined && { approval: part.approval },
    ...part.interrupt !== undefined && { interrupt: part.interrupt },
    ...part.addResult && { addResult: part.addResult },
    ...part.resume && { resume: part.resume },
    ...part.respondToApproval && {
      respondToApproval: part.respondToApproval
    }
  }) : undefined;
  return /* @__PURE__ */ jsx(TaskCard3, {
    className,
    label: taskLabel(part.toolName, part.args),
    meta: taskMeta(part.args),
    state: taskStateOf(part.status, part.isError),
    elapsed: elapsedMs === undefined ? undefined : formatElapsed(elapsedMs),
    actions,
    result,
    children: messages.length > 0 ? /* @__PURE__ */ jsx(TaskTranscript, {
      messages
    }) : undefined
  });
}

export { isTaskPart2, TaskCard2 };
