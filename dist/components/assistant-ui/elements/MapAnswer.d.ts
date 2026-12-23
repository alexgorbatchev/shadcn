import type { JSX } from "react";
import type { ComponentProps } from "react";
export interface IMapPin {
    id: string;
    label: string;
    detail: string;
    x: number;
    y: number;
}
export declare function MapAnswer({ pins, activeId, route, onSelect, ...props }: IMapAnswerProps): JSX.Element;
interface IMapAnswerProps extends Omit<ComponentProps<"div">, "children" | "pins" | "activeId" | "route" | "onSelect" | "className" | "style"> {
    pins: readonly IMapPin[];
    activeId: string;
    route?: boolean;
    onSelect?: (id: string) => void;
}
export {};
