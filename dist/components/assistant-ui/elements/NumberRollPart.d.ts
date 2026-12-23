import { type ReactElement } from "react";
import type { NumberRollRenderedPart } from "../utils/numberRollTypes.js";
interface INumberRollPartProps {
    part: NumberRollRenderedPart;
    direction: number;
    duration: number;
}
export declare function NumberRollPart({ part, direction, duration }: INumberRollPartProps): ReactElement;
export {};
