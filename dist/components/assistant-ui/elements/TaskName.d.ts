import type { JSX } from "react";
interface ITaskNameProps {
    label: string;
    /** Secondary text, such as the agent that runs the task. */
    meta?: string | undefined;
}
/** A task's name with its agent at the end of the line. The agent moves below the name before the name is cut. */
export declare function TaskName({ label, meta }: ITaskNameProps): JSX.Element;
export {};
