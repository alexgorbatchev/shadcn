import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function ChatPanel({ ...props }: ChatPanelProps): JSX.Element;
export declare function ChatPanelMessages({ ...props }: ChatPanelMessagesProps): JSX.Element;
export declare function ChatPanelUserMessage({ ...props }: ChatPanelUserMessageProps): JSX.Element;
export declare function ChatPanelAssistantMessage({ ...props }: ChatPanelAssistantMessageProps): JSX.Element;
export declare function ChatPanelTyping({ ...props }: ChatPanelTypingProps): JSX.Element;
export declare function ChatPanelComposer({ placeholder, onSend, value, onValueChange, ...props }: IChatPanelComposerProps): JSX.Element;
interface IChatPanelComposerProps extends Omit<Omit<ComponentProps<"form">, "children" | "placeholder" | "onSubmit">, "className" | "style"> {
    placeholder: string;
    onSend?: () => void;
    value?: string;
    onValueChange?: (value: string) => void;
}
type ChatPanelProps = Omit<ComponentProps<"div">, "className" | "style">;
type ChatPanelMessagesProps = Omit<ComponentProps<"div">, "className" | "style">;
type ChatPanelUserMessageProps = Omit<ComponentProps<"div">, "className" | "style">;
type ChatPanelAssistantMessageProps = Omit<ComponentProps<"p">, "className" | "style">;
type ChatPanelTypingProps = Omit<ComponentProps<"div">, "children" | "className" | "style">;
export {};
