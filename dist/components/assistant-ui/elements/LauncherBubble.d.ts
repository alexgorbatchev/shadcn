import { type ComponentProps, type JSX } from "react";
interface ILauncherBubbleProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    open: boolean;
    unread: number;
    greeting: string;
    prompts: readonly string[];
    replyExpectation?: string;
    onToggle?: () => void;
    onPick?: (prompt: string) => void;
    onStart?: () => void;
}
export declare function LauncherBubble({ open, unread, greeting, prompts, replyExpectation, onToggle, onPick, onStart, ...props }: ILauncherBubbleProps): JSX.Element;
export {};
