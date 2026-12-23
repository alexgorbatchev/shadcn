import type { JSX } from "react";
type RetrievalChunksProps = Omit<ComponentProps<"div">, "children" | "query" | "chunks" | "visibleCount" | "searching"> & {
    query: string;
    chunks: readonly IRetrievalChunk[];
    visibleCount: number;
    searching: boolean;
};
import type { ComponentProps } from "react";
export interface IRetrievalChunk {
    id: string;
    source: string;
    locator: string;
    score: number;
    text: string;
}
export declare function RetrievalChunks({ query, chunks, visibleCount, searching, className, ...props }: RetrievalChunksProps): JSX.Element;
export {};
