import type { JSX } from "react";
import type { ComponentProps } from "react";
export declare function Diagram({ title, zoom, children, onZoomIn, onZoomOut, onReset, onExpand, ...props }: IDiagramProps): JSX.Element;
interface IDiagramProps extends Omit<Omit<ComponentProps<"div">, "title" | "zoom" | "children" | "onZoomIn" | "onZoomOut" | "onReset" | "onExpand">, "className" | "style"> {
    title: string;
    zoom: number;
    children: React.ReactNode;
    onZoomIn?: () => void;
    onZoomOut?: () => void;
    onReset?: () => void;
    onExpand?: () => void;
}
export {};
