import type { ComponentProps, JSX } from "react";
import type { DataPoint } from "heat-graph";
interface IActivityGraphProps extends Omit<ComponentProps<"div">, "children" | "title" | "className" | "style"> {
    data: readonly DataPoint[];
    start: string | Date;
    end: string | Date;
    title: string;
    total: string;
}
export declare function ActivityGraph({ data, start, end, title, total, ...props }: IActivityGraphProps): JSX.Element;
export {};
