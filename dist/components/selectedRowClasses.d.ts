/**
 * The primary tint of a selected row in every table, on rows marked with `aria-selected` or `data-state="selected"`. It
 * stays the same under the pointer: a stronger one takes muted text below 4.5:1. Shadow offsets are physical, so the 3px
 * edge at the row's leading side takes its sign from the row's direction through `--row-lead`.
 */
export declare const selectedRowTint = "[--row-lead:1px] rtl:[--row-lead:-1px] [&:is([aria-selected=true],[data-state=selected])]:bg-primary/10 [&:is([aria-selected=true],[data-state=selected])]:hover:bg-primary/10";
/** A selected row that draws its leading edge itself. A `TableRow` leaves the edge to its first cell. */
export declare const selectedRowClasses = "[--row-lead:1px] rtl:[--row-lead:-1px] [&:is([aria-selected=true],[data-state=selected])]:bg-primary/10 [&:is([aria-selected=true],[data-state=selected])]:hover:bg-primary/10 [&:is([aria-selected=true],[data-state=selected])]:shadow-[inset_calc(3*var(--row-lead))_0_0_var(--primary)]";
