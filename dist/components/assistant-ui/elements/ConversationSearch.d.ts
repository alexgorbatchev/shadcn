import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface ISearchHit {
    id: string;
    before: string;
    match: string;
    after: string;
    position: number;
}
export declare function ConversationSearch({ query, hits, activeIndex, onQueryChange, onStep, ...props }: IConversationSearchProps): JSX.Element;
interface IConversationSearchProps extends Omit<Omit<ComponentProps<"div">, "children" | "query" | "hits" | "activeIndex" | "onQueryChange" | "onStep">, "className" | "style"> {
    query: string;
    hits: readonly ISearchHit[];
    activeIndex: number;
    onQueryChange?: (query: string) => void;
    onStep?: (delta: number) => void;
}
export {};
