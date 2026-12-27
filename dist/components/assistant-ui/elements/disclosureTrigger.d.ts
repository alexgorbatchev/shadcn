/**
 * The one-line button that opens a reasoning or tool panel in a conversation. Its ring is drawn inside its own edge, so
 * neither the panel below it nor a clipping parent cuts the ring. The padding keeps the first line centred when the
 * label wraps at touch size, where the button is taller than one line.
 */
export declare const disclosureTrigger = "group/trigger flex min-h-(--ag-target-min) cursor-pointer items-center gap-2 rounded-sm px-1 py-[max(--spacing(1.5),calc((var(--ag-target-min)-1lh)/2))] text-start text-sm text-muted-foreground transition-colors outline-1 -outline-offset-1 outline-solid outline-input hover:bg-accent hover:text-foreground focus-visible:outline-(length:--focus-line) focus-visible:-outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none";
