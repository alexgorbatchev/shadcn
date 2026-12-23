import { type ComponentProps, type JSX } from "react";
export interface IScrollAnchorMessage {
    role: "user" | "assistant";
    text: string;
}
interface IScrollAnchorProps extends Omit<ComponentProps<"div">, "children"> {
    messages: readonly IScrollAnchorMessage[];
    isFollowing: boolean;
    unreadCount: number;
    onFollowingChange: (isFollowing: boolean) => void;
}
export declare function ScrollAnchor({ messages, isFollowing, unreadCount, onFollowingChange, className, ...props }: IScrollAnchorProps): JSX.Element;
export {};
