import type { JSX } from "react";
type ThinkingIndicatorProps = Omit<ComponentProps<"div">, "children" | "label" | "elapsed"> & {
  label: string;
  elapsed?: string;
};
import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { ShimmerLabel } from "./ShimmerLabel.js";
export function ThinkingIndicator({ label, elapsed, className, ...props }: ThinkingIndicatorProps): JSX.Element {
  return (
    <div
      data-testid="ThinkingIndicator"
      data-slot="thinking-indicator"
      className={cn(cn("text-muted-foreground flex items-start gap-2 text-sm"), className)}
      {...props}
    >
      {/* As wide as an icon and as tall as a line, so the label lines up with steps marked by icons and wraps below itself. */}
      <span aria-hidden className="flex h-[1lh] w-[1em] shrink-0 items-center justify-center">
        <span className="size-1.5 animate-pulse rounded-full bg-primary motion-reduce:animate-none" />
      </span>
      <ShimmerLabel key={label}>{label}</ShimmerLabel>
      {elapsed !== undefined && (
        <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>{elapsed}</span>
      )}
    </div>
  );
}
