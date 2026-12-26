import type { JSX } from "react";
interface ITaskNameProps {
    label: string;
    /** Secondary text, such as the agent that runs the task. */
    meta?: string | undefined;
}
/** The agent moves to a new line first. Longer names wrap so their distinguishing suffix stays visible. */
export declare function TaskName({ label, meta }: ITaskNameProps): JSX.Element;
export {};
