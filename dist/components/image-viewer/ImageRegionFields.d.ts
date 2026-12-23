import { type ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
import type { IImageRect } from "./types.js";
export interface IImageRegionFieldsProps extends IDensityProps {
    region: IImageRect;
    onRegionChange: (region: IImageRect) => void;
    /** Accessible name of the group. Defaults to "Region". */
    label?: string;
    className?: string;
}
/**
 * A placed region's Left, Top, Width and Height as four percent fields that take typed values, for steps finer than
 * the arrow keys' 5%. Values outside the image are pulled back inside it.
 */
export declare function ImageRegionFields({ region, onRegionChange, label, className, density, }: IImageRegionFieldsProps): ReactElement;
