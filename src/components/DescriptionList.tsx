import type { IDensityProps } from "../density/types.js";
import { createContext, useContext } from "react";
import type { ComponentProps, ReactElement } from "react";
import type { StackDirection } from "../layout/types.js";
import { cn } from "../utils/cn.js";

type DescriptionListOrientation = StackDirection | "aligned";

const DescriptionListOrientationContext = createContext<DescriptionListOrientation>("vertical");

const LIST_LAYOUTS: Record<DescriptionListOrientation, string> = {
  vertical: "flex flex-col gap-panel",
  horizontal: "flex flex-col gap-2",
  aligned: "grid grid-cols-1 gap-x-4 gap-y-2 @xs:grid-cols-[fit-content(40%)_minmax(0,1fr)]",
};

const ITEM_LAYOUTS: Record<DescriptionListOrientation, string> = {
  vertical: "flex flex-col gap-1",
  horizontal: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1",
  // The items share the list's columns, so every detail starts at the same edge.
  aligned: "col-span-full grid grid-cols-subgrid items-baseline gap-y-0.5",
};

type DescriptionListProps = ComponentProps<"dl"> &
  IDensityProps & {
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
function DescriptionList({
  density,
  orientation = "vertical",
  className,
  ...props
}: DescriptionListProps): ReactElement {
  const list = (
    <dl
      data-density={density}
      data-slot="description-list"
      data-orientation={orientation}
      className={cn("w-full min-w-0 text-sm", LIST_LAYOUTS[orientation], className)}
      {...props}
    />
  );
  return (
    <DescriptionListOrientationContext.Provider value={orientation}>
      {/* A container query cannot restyle its own container, so the aligned list measures a wrapper. */}
      {orientation === "aligned" ? <div className="@container w-full min-w-0">{list}</div> : list}
    </DescriptionListOrientationContext.Provider>
  );
}

type DescriptionListItemProps = ComponentProps<"div"> & IDensityProps;

/** One term and its details; HTML allows a `div` to group them inside a `dl`. */
function DescriptionListItem({ density, className, ...props }: DescriptionListItemProps): ReactElement {
  const orientation = useContext(DescriptionListOrientationContext);
  return (
    <div
      data-density={density}
      data-slot="description-list-item"
      className={cn("min-w-0", ITEM_LAYOUTS[orientation], className)}
      {...props}
    />
  );
}

type DescriptionTermProps = ComponentProps<"dt"> &
  IDensityProps & {
    /** `muted` (the default) suits a question above its answer; `default` suits a label that is the primary text. */
    tone?: "muted" | "default";
  };

function DescriptionTerm({ density, tone = "muted", className, ...props }: DescriptionTermProps): ReactElement {
  return (
    <dt
      data-density={density}
      data-slot="description-term"
      className={cn(
        "min-w-0 font-medium break-words",
        tone === "muted" ? "text-muted-foreground" : "text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type DescriptionDetailsProps = ComponentProps<"dd"> & IDensityProps;

/** The details keep their line breaks, so multi-line text reads as it was written. */
function DescriptionDetails({ density, className, ...props }: DescriptionDetailsProps): ReactElement {
  return (
    <dd
      data-density={density}
      data-slot="description-details"
      className={cn("min-w-0 break-words whitespace-pre-wrap text-foreground", className)}
      {...props}
    />
  );
}

export { DescriptionList, DescriptionListItem, DescriptionTerm, DescriptionDetails };
export type {
  DescriptionListOrientation,
  DescriptionListProps,
  DescriptionListItemProps,
  DescriptionTermProps,
  DescriptionDetailsProps,
};
