import type { JSX } from "react";
type WebSearchProps = Omit<ComponentProps<"div">, "children" | "query" | "results" | "visibleResults" | "searching" | "cycle"> & {
    query: string;
    results: readonly IWebSearchResult[];
    visibleResults: number;
    searching: boolean;
    cycle: number;
};
import type { ComponentProps } from "react";
export interface IWebSearchResult {
    title: string;
    domain: string;
}
export declare function WebSearch({ query, results, visibleResults, searching, cycle, className, ...props }: WebSearchProps): JSX.Element;
export {};
