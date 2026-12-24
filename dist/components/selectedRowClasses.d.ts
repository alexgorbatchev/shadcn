/**
 * How a selected row looks in every table: a primary tint and a 3px primary edge at the row's leading side, on rows
 * marked with `aria-selected` or `data-state="selected"`. Shadow offsets are physical, so the edge takes its sign from
 * the row's direction through `--row-lead`. The tint stays the same under the pointer: a stronger one takes muted text
 * below 4.5:1.
 */
export declare const selectedRowClasses = "[--row-lead:1px] [&:dir(rtl)]:[--row-lead:-1px] [&:is([aria-selected=true],[data-state=selected])]:bg-primary/10 [&:is([aria-selected=true],[data-state=selected])]:shadow-[inset_calc(3*var(--row-lead))_0_0_var(--primary)] [&:is([aria-selected=true],[data-state=selected])]:hover:bg-primary/10";
