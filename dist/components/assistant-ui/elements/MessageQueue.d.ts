import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IQueuedMessage {
    id: string;
    text: string;
}
export declare function MessageQueue({ running, queued, onCancel, ...props }: IMessageQueueProps): JSX.Element;
interface IMessageQueueProps extends Omit<Omit<ComponentProps<"div">, "children" | "running" | "queued" | "onCancel">, "className" | "style"> {
    running: string;
    queued: readonly IQueuedMessage[];
    onCancel?: (id: string) => void;
}
export {};
