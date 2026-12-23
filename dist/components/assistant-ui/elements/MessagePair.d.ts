import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IMessagePairProps extends Omit<Omit<ComponentProps<"div">, "children" | "onCopy">, "className" | "style"> {
    userMessage: string;
    words: readonly string[];
    visibleWords: number;
    streaming: boolean;
    variant?: "bubble" | "flat";
    onCopy?: () => void;
    onRegenerate?: () => void;
}
export declare function MessagePair({ userMessage, words, visibleWords, streaming, variant, onCopy, onRegenerate, ...props }: IMessagePairProps): JSX.Element;
