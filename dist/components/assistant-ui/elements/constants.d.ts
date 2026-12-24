export declare const paper = "bg-card border border-frame-edge text-card-foreground shadow-frame";
/** One card in a conversation: the shared frame, corner and inset. Set the gap, width cap and layout where it is used. */
export declare const card = "bg-card border border-frame-edge text-card-foreground shadow-frame flex w-full flex-col rounded-md p-panel-sm";
/** A band of a card whose content reaches the frame, with the same side inset as `card`. */
export declare const cardBand = "px-panel-sm py-control-y";
/** Divides two bands of one card. */
export declare const cardDivider = "border-t border-border";
export declare const floating = "bg-popover border border-frame-edge text-popover-foreground shadow-frame";
export declare const field = "bg-field border border-input";
export declare const fieldInteractive = "bg-field border border-input transition-colors hover:bg-accent";
export declare const labelSwap = "col-start-1 row-start-1 flex w-max items-center gap-1.5 leading-none transition-[opacity] duration-300 motion-reduce:transition-none";
export declare const labelSwapIn = "opacity-100 ";
export declare const labelSwapOut = "pointer-events-none select-none opacity-0";
export declare const collapsePanel = "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-[ending-style]:h-0 data-[starting-style]:h-0 motion-reduce:transition-none";
/** Code, paths, identifiers and numbers in columns. Words, labels and dates use the interface font. */
export declare const mono = "font-mono text-sm";
export declare const codeScroll = "overflow-x-auto";
export declare const codeSurface = "w-max min-w-full";
export declare const REASONING_ANIMATION_DURATION = 200;
export declare const HEAT_GRAPH_COLOR_SCALE: string[];
