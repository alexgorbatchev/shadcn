import type { JSX, ComponentProps } from "react";
export type Reaction = "up" | "down" | null;
export interface IMessageActionsProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    copied: boolean;
    reaction: Reaction;
    regenerating: boolean;
    onCopy: () => void;
    onReactionChange: (reaction: Reaction) => void;
    onRegenerate: () => void;
    onMore: () => void;
}
export declare function MessageActions({ copied, reaction, regenerating, onCopy, onReactionChange, onRegenerate, onMore, ...props }: IMessageActionsProps): JSX.Element;
