import type { CalendarMark, CalendarProps } from "./types.js";

const MARK_CLASSES: Record<CalendarMark, string> = {
  // The fill wins over a tint of the same day, and its text over the color of today. A pointer over the day paints the
  // button's own surface, so the number returns to the color for that surface.
  filled:
    "rounded-md bg-primary! text-primary-foreground! [--calendar-mark-ring:var(--primary-foreground)] [&>button]:text-primary-foreground [&>button:hover]:text-foreground",
  outlined: "rounded-md outline-1 -outline-offset-1 outline-primary outline-dashed",
  tinted: "rounded-md bg-primary/15",
  ringed: "rounded-md ring-2 ring-[var(--calendar-mark-ring,var(--primary))] ring-inset",
  // In the space above the number, clear of today's bar below it, and in the number's color on whatever lies under it.
  dotted:
    "after:pointer-events-none after:absolute after:top-[3px] after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-current has-[>button:hover]:after:bg-foreground has-[>button[data-selected-single=true]]:after:bg-primary-foreground",
};
const MARKS: readonly CalendarMark[] = ["filled", "outlined", "tinted", "ringed", "dotted"];

/** Adds the marked days to the calendar's own modifiers, under names an app's modifiers cannot take by accident. */
export function getCalendarMarkProps({
  marks,
  modifiers,
  modifiersClassNames,
}: Pick<CalendarProps, "marks" | "modifiers" | "modifiersClassNames">): Pick<
  CalendarProps,
  "modifiers" | "modifiersClassNames"
> {
  const marked = MARKS.filter((mark) => marks?.[mark] !== undefined);
  return {
    modifiers: { ...modifiers, ...Object.fromEntries(marked.map((mark) => [`mark_${mark}`, marks?.[mark]])) },
    modifiersClassNames: {
      ...modifiersClassNames,
      ...Object.fromEntries(marked.map((mark) => [`mark_${mark}`, MARK_CLASSES[mark]])),
    },
  };
}
