import type { JSX } from "react";
type StreamingTextProps = Omit<ComponentProps<"p">, "children" | "segments" | "count" | "streaming"> & {
    segments: ISegment[];
    count: number;
    streaming: boolean;
};
import { type ComponentProps } from "react";
export interface ISegment {
    text: string;
    mono?: boolean;
}
export declare function StreamingText({ segments, count, streaming, className, ...props }: StreamingTextProps): JSX.Element;
export {};
