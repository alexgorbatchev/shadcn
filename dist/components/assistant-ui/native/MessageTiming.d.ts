import { type ReactElement } from "react";
/**
 * Shows streaming stats (TTFT, total time, tok/s, chunks) as a badge with a
 * keyboard-accessible popover. Renders nothing until the stream completes.
 *
 * Place it inside `ActionBarPrimitive.Root` in your `thread.tsx` so it
 * inherits the action bar's autohide behaviour:
 *
 * ```tsx
 * import { MessageTiming } from "./MessageTiming.js";
 *
 * <ActionBarPrimitive.Root >
 *   <ActionBarPrimitive.Copy />
 *   <ActionBarPrimitive.Reload />
 *   <MessageTiming />  // <-- add this
 * </ActionBarPrimitive.Root>
 * ```
 *
 * @param side - Side of the popover relative to the badge trigger.
 * @default "right"
 */
export declare function MessageTiming({ className, side, }: {
    className?: string;
    side?: "top" | "right" | "bottom" | "left";
}): ReactElement | null;
