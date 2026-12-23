/** Widths in CSS pixels, as laid out at the current density. */
export interface IToolbarMetrics {
    /** Space inside the toolbar's padding. */
    available: number;
    /** One tool; the overflow button is the same size. */
    tool: number;
    /** Space between neighbours in the toolbar and in its groups. */
    gap: number;
    /** A separator with its margins. */
    separator: number;
}
/**
 * How many leading tools fit on one line. When some do not, room is kept for a separator and the overflow button that
 * lists the rest. At least one tool always stays.
 */
export declare function getFittingToolCount(groupSizes: readonly number[], metrics: IToolbarMetrics): number;
