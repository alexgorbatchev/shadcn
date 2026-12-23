import { MessagePrimitive } from "@assistant-ui/react";
import { type ReactElement } from "react";
type TaskGroupProps = {
    group: MessagePrimitive.GroupedParts.GroupPart;
    className?: string;
};
export declare function TaskGroup({ group, className }: TaskGroupProps): ReactElement;
export {};
