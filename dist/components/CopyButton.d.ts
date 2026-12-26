import type { ComponentProps, ReactElement } from "react";
import { type LucideIcon } from "lucide-react";
import { Button } from "./Button.js";
import { TooltipContent } from "./Tooltip.js";
type CopyButtonProps = Omit<ComponentProps<typeof Button>, "children" | "value" | "onClick" | "onCopy" | "truncate"> & {
    /** The text to copy, or a function that reads it when the button is pressed. */
    value: string | (() => string);
    /** Names the action. An icon button shows it as a tooltip. */
    label?: string;
    copiedLabel?: string;
    failedLabel?: string;
    /** The icon beside `failedLabel`: a warning sign by default, `RotateCcwIcon` for a label that offers another try. */
    failedIcon?: LucideIcon;
    /** Preferred tooltip side for an icon button. */
    tooltipSide?: ComponentProps<typeof TooltipContent>["side"];
    /** Called after each attempt with whether the browser accepted the text. */
    onCopy?: (isCopied: boolean) => void;
};
/**
 * Copies text and shows the outcome in place. Browsers refuse the clipboard to plain-HTTP pages, so a failure stays on
 * the button until the next press; keep the text itself visible and selectable. Use an `icon` size for the icon alone.
 */
declare function CopyButton({ value, label, copiedLabel, failedLabel, failedIcon, tooltipSide, onCopy, variant, size, ...props }: CopyButtonProps): ReactElement;
export { CopyButton };
export type { CopyButtonProps };
