import type { NumberRollPartValue, NumberRollRenderedPart } from "./numberRollTypes.js";
/** Preserve integer place identity from the right, independently of the formatted width. */
export declare function getNumberRollParts(value: number, formatter: Intl.NumberFormat, prefix?: string, suffix?: string): NumberRollPartValue[];
export declare function mergeNumberRollParts(previous: readonly NumberRollRenderedPart[], next: readonly NumberRollPartValue[]): NumberRollRenderedPart[];
export declare function getRollDelta(from: number, to: number, direction: number): number;
export declare function getNumberRollCellOffset(cell: number, position: number): number;
