import type { JSX } from "react";
import type { TaskCardState } from "./TaskCard.js";
type TaskStateIconProps = {
    /** State of a task, plan step, job, run or todo. `partial` is a finished job that did only part of its work. */
    state: TaskCardState | "partial";
};
/**
 * The one marker for a finished, running, waiting, failed or cancelled piece of work. It is decorative: name the state in
 * text beside it. Wrap it in `IconSlot` where the text can wrap, so the marker stays on the first line.
 */
export declare function TaskStateIcon({ state }: TaskStateIconProps): JSX.Element;
export {};
