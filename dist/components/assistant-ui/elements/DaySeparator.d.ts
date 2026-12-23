import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IDatedMessage {
    id: string;
    day: string;
    time: string;
    role: "user" | "assistant";
    text: string;
}
export declare function DaySeparator({ messages, ...props }: IDaySeparatorProps): JSX.Element;
interface IDaySeparatorProps extends Omit<ComponentProps<"div">, "children" | "messages" | "className" | "style"> {
    messages: readonly IDatedMessage[];
}
export {};
