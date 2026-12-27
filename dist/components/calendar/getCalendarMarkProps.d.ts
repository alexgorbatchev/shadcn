import type { CalendarProps } from "./types.js";
/** Adds the marked days to the calendar's own modifiers, under names an app's modifiers cannot take by accident. */
export declare function getCalendarMarkProps({ marks, modifiers, modifiersClassNames, }: Pick<CalendarProps, "marks" | "modifiers" | "modifiersClassNames">): Pick<CalendarProps, "modifiers" | "modifiersClassNames">;
