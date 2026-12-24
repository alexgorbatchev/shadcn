import type { ComponentProps, JSX } from "react";
import type { ILabelValue } from "../../../options/types.js";
interface IReadOnlySegmentsProps extends Omit<ComponentProps<"div">, "children" | "className" | "style"> {
    segments: readonly ILabelValue[];
    value: string;
}
/** The choices of a segmented control that the reader can see but not change, with the current one marked. */
export declare function ReadOnlySegments({ segments, value, ...props }: IReadOnlySegmentsProps): JSX.Element;
export {};
