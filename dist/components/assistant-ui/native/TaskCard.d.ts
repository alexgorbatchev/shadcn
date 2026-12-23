import type { ReactElement } from "react";
import { type ToolCallMessagePart, type ToolCallMessagePartProps, type ToolCallMessagePartStatus } from "@assistant-ui/react";
type TaskCardProps = {
    part: TaskPart;
    className?: string;
};
export type { TaskCardState } from "../elements/TaskCard.js";
export type TaskPart = ToolCallMessagePart & {
    readonly status: ToolCallMessagePartStatus;
} & Partial<Pick<ToolCallMessagePartProps, "addResult" | "resume" | "respondToApproval">>;
export declare function TaskCard({ part, className }: TaskCardProps): ReactElement;
