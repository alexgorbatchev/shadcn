import type { JSX } from "react";
type StoppedRunProps = Omit<ComponentProps<"div">, "children" | "words" | "reason" | "onContinue" | "onDiscard"> & {
    words: readonly string[];
    reason: string;
    onContinue?: () => void;
    onDiscard?: () => void;
};
import type { ComponentProps } from "react";
export declare function StoppedRun({ words, reason, onContinue, onDiscard, className, ...props }: StoppedRunProps): JSX.Element;
export {};
