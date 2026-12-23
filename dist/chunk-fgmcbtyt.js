// src/components/assistant-ui/elements/constants.ts
var paper = "bg-card border border-frame-edge text-card-foreground shadow-frame";
var floating = "bg-popover border border-frame-edge text-popover-foreground shadow-frame";
var field = "bg-secondary border border-input";
var fieldInteractive = "bg-secondary border border-input transition-colors hover:bg-accent";
var inkButton = "rounded-sm border border-transparent bg-primary font-semibold text-primary-foreground transition-colors hover:brightness-110 motion-reduce:transition-none";
var labelSwap = "col-start-1 row-start-1 flex w-max items-center gap-1.5 leading-none transition-[opacity] duration-300 motion-reduce:transition-none";
var labelSwapIn = "opacity-100 ";
var labelSwapOut = "pointer-events-none select-none opacity-0";
var collapsePanel = "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-[ending-style]:h-0 data-[starting-style]:h-0 motion-reduce:transition-none";
var mono = "font-mono text-sm";
var codeScroll = "overflow-x-auto";
var codeSurface = "w-max min-w-full";
var REASONING_ANIMATION_DURATION = 200;
var HEAT_GRAPH_COLOR_SCALE = [
  "color-mix(in srgb, var(--foreground) 6%, transparent)",
  "color-mix(in srgb, var(--primary) 25%, transparent)",
  "color-mix(in srgb, var(--primary) 45%, transparent)",
  "color-mix(in srgb, var(--primary) 70%, transparent)",
  "var(--primary)"
];

export { paper, floating, field, fieldInteractive, inkButton, labelSwap, labelSwapIn, labelSwapOut, collapsePanel, mono, codeScroll, codeSurface, REASONING_ANIMATION_DURATION, HEAT_GRAPH_COLOR_SCALE };
