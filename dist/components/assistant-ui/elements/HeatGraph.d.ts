import { type JSX } from "react";
import { type DataPoint } from "heat-graph";
import type { IDensityProps } from "../../../density/types.js";
interface IHeatGraphProps extends IDensityProps {
    data: readonly DataPoint[];
    start?: string | Date;
    end?: string | Date;
    showMonths?: boolean;
}
export declare function HeatGraph({ data, start, end, density, showMonths }: IHeatGraphProps): JSX.Element;
export {};
