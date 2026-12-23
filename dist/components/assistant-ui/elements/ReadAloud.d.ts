import type { JSX } from "react";
type ReadAloudProps = Omit<ComponentProps<"div">, "children" | "words" | "spokenIndex" | "playing" | "rate" | "elapsed" | "duration" | "onToggle" | "onRateChange"> & {
    words: readonly string[];
    spokenIndex: number;
    playing: boolean;
    rate: number;
    elapsed: string;
    duration: string;
    onToggle?: () => void;
    onRateChange?: () => void;
};
import type { ComponentProps } from "react";
export declare function ReadAloud({ words, spokenIndex, playing, rate, elapsed, duration, onToggle, onRateChange, className, ...props }: ReadAloudProps): JSX.Element;
export {};
