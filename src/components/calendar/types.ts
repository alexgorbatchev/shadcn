import type { IAnalyticsProps } from "../../analytics/types.js";
import type { ComponentProps } from "react";
import type { DayPicker, Matcher } from "@daypicker/react";
import type { IDensityProps } from "../../density/types.js";
import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "../Button.js";

/**
 * How a marked day looks. The looks combine, such as a `dotted` day that is also `filled`:
 * - `filled`: in the primary color, for something that happened;
 * - `outlined`: a dashed edge, for something expected;
 * - `tinted`: a light tint, for a span of days;
 * - `ringed`: a solid ring, for one day that stands out;
 * - `dotted`: a dot above the number, for a day that holds something.
 */
type CalendarMark = "filled" | "outlined" | "tinted" | "ringed" | "dotted";
/** The days of each look, as dates, ranges or any other DayPicker matcher. */
type CalendarMarks = Partial<Record<CalendarMark, Matcher | Matcher[]>>;

type CalendarProps = IAnalyticsProps &
  ComponentProps<typeof DayPicker> &
  IDensityProps & {
    buttonVariant?: VariantProps<typeof buttonVariants>["variant"];
    /**
     * Days with a meaning of their own, independent of the selection. Color alone does not tell people or assistive
     * technology what a mark means: explain the marks beside the calendar, and name them in `labels.labelDayButton`.
     */
    marks?: CalendarMarks;
  };

export type { CalendarMark, CalendarMarks, CalendarProps };
