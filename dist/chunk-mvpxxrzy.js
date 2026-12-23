import {
  AgentStatus3
} from "./chunk-gv36nb1k.js";
import {
  formatElapsed,
  useTaskElapsed
} from "./chunk-1s7af44v.js";
import {
  summarizeTasks,
  summaryState2,
  summaryLabel2
} from "./chunk-yqs310vg.js";

// src/components/assistant-ui/hooks/useTaskSummary.ts
import { useMemo } from "react";
import { useAuiState } from "@assistant-ui/react";
function useTaskSummary2() {
  const tasks = useAuiState((state) => state.thread.tasks);
  return useMemo(() => summarizeTasks(tasks), [tasks]);
}

// src/components/assistant-ui/native/AgentStatus.tsx
import { jsx } from "react/jsx-runtime";
function AgentStatus2({ className }) {
  const summary = useTaskSummary2();
  const elapsedMs = useTaskElapsed(summary.startedAt === undefined ? undefined : { startedAt: summary.startedAt }, summary.running > 0);
  if (summary.running === 0 && summary.waiting === 0)
    return null;
  return /* @__PURE__ */ jsx(AgentStatus3, {
    className,
    state: summaryState2(summary),
    label: summaryLabel2(summary),
    elapsed: elapsedMs === undefined ? undefined : formatElapsed(elapsedMs)
  });
}

export { useTaskSummary2, AgentStatus2 };
