import type { JSX } from "react";
export interface ISource {
    domain?: string | undefined;
    title: string;
    url?: string | undefined;
    snippet?: string | undefined;
    author?: string | undefined;
    publishedAt?: string | undefined;
}
export interface ISourcesProps {
    sources: readonly ISource[];
    open: boolean;
    onOpenChange: (open: boolean) => void;
    layout?: "grid" | "list" | undefined;
    hideTrigger?: boolean | undefined;
    locale?: string | undefined;
}
export declare function Sources({ sources, open, onOpenChange, layout, hideTrigger, locale, }: ISourcesProps): JSX.Element;
