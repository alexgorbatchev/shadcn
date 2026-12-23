import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import type { StackDirection } from "../layout/types.js";
type DescriptionListOrientation = StackDirection | "aligned";
type DescriptionListProps = ComponentProps<"dl"> & IDensityProps & {
    /**
     * `vertical` (the default) stacks each term above its details. `horizontal` puts the term at the start and the
     * details at the end of one row, for short pairs such as a shortcut and its keys; a row too narrow for both wraps.
     * `aligned` puts the terms in one column and the details in the next, for the facts about one thing; the terms'
     * column is as wide as the longest term, up to 40%, and the pairs stack where the list is narrow.
     */
    orientation?: DescriptionListOrientation;
};
/**
 * A description list. Stacked by default: each item puts its term on one line and its details under it, full width,
 * in reading order at every width, for question-and-answer summaries and other pairs whose terms can be long.
 */
declare function DescriptionList({ density, orientation, className, ...props }: DescriptionListProps): ReactElement;
type DescriptionListItemProps = ComponentProps<"div"> & IDensityProps;
/** One term and its details; HTML allows a `div` to group them inside a `dl`. */
declare function DescriptionListItem({ density, className, ...props }: DescriptionListItemProps): ReactElement;
type DescriptionTermProps = ComponentProps<"dt"> & IDensityProps & {
    /** `muted` (the default) suits a question above its answer; `default` suits a label that is the primary text. */
    tone?: "muted" | "default";
};
declare function DescriptionTerm({ density, tone, className, ...props }: DescriptionTermProps): ReactElement;
type DescriptionDetailsProps = ComponentProps<"dd"> & IDensityProps;
/** The details keep their line breaks, so multi-line text reads as it was written. */
declare function DescriptionDetails({ density, className, ...props }: DescriptionDetailsProps): ReactElement;
export { DescriptionList, DescriptionListItem, DescriptionTerm, DescriptionDetails };
export type { DescriptionListOrientation, DescriptionListProps, DescriptionListItemProps, DescriptionTermProps, DescriptionDetailsProps, };
