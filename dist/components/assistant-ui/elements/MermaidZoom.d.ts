import { type JSX, type ReactNode } from "react";
interface IMermaidZoomProps {
    svg: string;
    children: ReactNode;
}
export declare function MermaidZoom({ svg, children }: IMermaidZoomProps): JSX.Element;
export {};
