import type { JSX } from "react";
import type { IConversationTurn } from "./types.js";
type SharedConversationProps = Omit<ComponentProps<"div">, "children" | "title" | "sharedBy" | "sharedAt" | "turns" | "onContinue"> & {
    title: string;
    sharedBy: string;
    sharedAt: string;
    turns: readonly ISharedTurn[];
    onContinue?: () => void;
};
import type { ComponentProps } from "react";
export type ISharedTurn = IConversationTurn;
export declare function SharedConversation({ title, sharedBy, sharedAt, turns, onContinue, className, ...props }: SharedConversationProps): JSX.Element;
export {};
