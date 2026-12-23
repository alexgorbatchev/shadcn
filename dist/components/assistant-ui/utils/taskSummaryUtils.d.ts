import type { TaskState } from "@assistant-ui/react";
import type { AgentState } from "../elements/AgentStatus.js";
import type { TaskSummary } from "./taskSummary/types.js";
export declare function summarizeTasks(tasks: readonly TaskState[]): TaskSummary;
export declare function summaryState(summary: TaskSummary): AgentState;
export declare function summaryLabel(summary: TaskSummary): string;
