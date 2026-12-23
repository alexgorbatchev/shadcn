import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IContextSegment {
    label: string;
    tokens: number;
    tone: ContextSegmentTone;
}
type ContextSegmentTone = "primary" | "success" | "warning" | "muted";
export declare function ContextBreakdown({ segments, limit, variant, ...props }: IContextBreakdownProps): JSX.Element;
interface IContextBreakdownProps extends Omit<ComponentProps<"div">, "children" | "segments" | "limit" | "className" | "style"> {
    segments: readonly IContextSegment[];
    limit: number;
    variant?: "default" | "embedded";
}
export {};
