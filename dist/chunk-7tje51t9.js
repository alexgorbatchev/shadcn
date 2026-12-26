import {
  taskStateOf,
  taskLabel
} from "./chunk-1s7af44v.js";

// src/components/assistant-ui/utils/taskSummaryUtils.ts
function summarizeTasks(tasks) {
  let running = 0;
  let waiting = 0;
  let failed = 0;
  let startedAt;
  let runningLabel;
  for (const task of tasks) {
    const state = taskStateOf(task.status, task.isError);
    if (state === "working") {
      running += 1;
      runningLabel ??= taskLabel(task.toolName, task.args);
      const taskStartedAt = task.timing?.startedAt;
      if (taskStartedAt !== undefined && (startedAt === undefined || taskStartedAt < startedAt)) {
        startedAt = taskStartedAt;
      }
    } else if (state === "waiting")
      waiting += 1;
    else if (state === "failed")
      failed += 1;
  }
  return { total: tasks.length, running, waiting, failed, startedAt, runningLabel };
}
function summaryState2(summary) {
  if (summary.running > 0)
    return "working";
  if (summary.waiting > 0)
    return "waiting";
  return summary.failed > 0 ? "failed" : "done";
}
var plural = (count, noun) => `${count} ${count === 1 ? noun : `${noun}s`}`;
function summaryLabel2(summary) {
  if (summary.running === 1 && summary.runningLabel !== undefined)
    return summary.runningLabel;
  if (summary.running > 0)
    return `${summary.running} of ${plural(summary.total, "task")} running`;
  if (summary.waiting > 0)
    return `${plural(summary.waiting, "task")} waiting for input`;
  if (summary.failed > 0)
    return summary.failed === summary.total ? `${plural(summary.failed, "task")} failed` : `${summary.failed} of ${plural(summary.total, "task")} failed`;
  return `${plural(summary.total, "task")} done`;
}

export { summarizeTasks, summaryState2, summaryLabel2 };
