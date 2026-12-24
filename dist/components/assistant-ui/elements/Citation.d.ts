import type { ComponentProps, JSX } from "react";
import { HoverCard } from "../../HoverCard.js";
export interface ISource {
    domain?: string;
    title: string;
    snippet: string;
    url?: string;
    publishedAt?: string;
}
export interface ICitationProps extends Omit<ComponentProps<"button">, "aria-label" | "children" | "type"> {
    index: number;
    source: ISource;
    open?: boolean;
    onOpenChange?: ComponentProps<typeof HoverCard>["onOpenChange"];
}
export declare function Citation({ index, source, open, onOpenChange, className, ...props }: ICitationProps): JSX.Element;
