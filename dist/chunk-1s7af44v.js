// src/components/assistant-ui/utils/taskUtils.ts
var TASK_PAGE_SIZE = 4;
var LABEL_KEYS = ["description", "task", "title", "name", "prompt", "query", "instructions"];
var META_KEYS = ["subagent_type", "subagentType", "agent", "model"];
function firstString(args, keys) {
  if (typeof args !== "object" || args === null)
    return;
  const record = args;
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim() !== "")
      return value.trim();
  }
  return;
}
function taskStateOf(status, isError) {
  if (status.type === "running")
    return "working";
  if (status.type === "requires-action")
    return "waiting";
  if (status.type === "incomplete") {
    return status.reason === "cancelled" ? "cancelled" : "failed";
  }
  if (isError)
    return "failed";
  return "done";
}
function taskLabel(toolName, args) {
  return firstString(args, LABEL_KEYS) ?? toolName;
}
function taskMeta(args) {
  return firstString(args, META_KEYS);
}
function formatElapsed(ms) {
  if (ms < 1000)
    return "<1s";
  const seconds = ms / 1000;
  if (seconds < 10)
    return `${(Math.floor(seconds * 10) / 10).toFixed(1)}s`;
  if (seconds < 60)
    return `${Math.floor(seconds)}s`;
  return `${Math.floor(seconds / 60)}m ${Math.floor(seconds % 60)}s`;
}

// src/components/assistant-ui/hooks/useTaskElapsed.ts
import { useMemo, useSyncExternalStore } from "react";
function createTaskClock(isTicking) {
  let now;
  return {
    subscribe(onChange) {
      if (!isTicking)
        return () => {};
      now = Date.now();
      onChange();
      const interval = setInterval(() => {
        now = Date.now();
        onChange();
      }, 1000);
      return () => clearInterval(interval);
    },
    getSnapshot: () => now
  };
}
function readServerSnapshot() {
  return;
}
function useTaskElapsed(timing, isRunning) {
  const isTicking = timing !== undefined && timing.completedAt === undefined && isRunning;
  const clock = useMemo(() => createTaskClock(isTicking), [isTicking]);
  const now = useSyncExternalStore(clock.subscribe, clock.getSnapshot, readServerSnapshot);
  if (timing === undefined)
    return;
  if (timing.completedAt !== undefined)
    return Math.max(0, timing.completedAt - timing.startedAt);
  return isTicking && now !== undefined ? Math.max(0, now - timing.startedAt) : undefined;
}

export { TASK_PAGE_SIZE, taskStateOf, taskLabel, taskMeta, formatElapsed, useTaskElapsed };
