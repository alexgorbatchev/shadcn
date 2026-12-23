import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IDocumentAnchor {
    page: number;
    quote: string;
}
export declare function DocumentReference({ title, pages, anchors, activePage, onJump, ...props }: IDocumentReferenceProps): JSX.Element;
interface IDocumentReferenceProps extends Omit<ComponentProps<"div">, "children" | "title" | "pages" | "anchors" | "activePage" | "onJump" | "className" | "style"> {
    title: string;
    pages: number;
    anchors: readonly IDocumentAnchor[];
    activePage: number;
    onJump?: (page: number) => void;
}
export {};
