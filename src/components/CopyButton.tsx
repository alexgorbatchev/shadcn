import type { ComponentProps, ReactElement } from "react";
import { CheckIcon, CircleAlertIcon, CopyIcon, type LucideIcon } from "lucide-react";
import { useCopy, type CopyStatus } from "../hooks/useCopy.js";
import { Button } from "./Button.js";
import { Tooltip, TooltipContent, TooltipTrigger } from "./Tooltip.js";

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
function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  failedLabel = "Copy failed",
  failedIcon = CircleAlertIcon,
  tooltipSide,
  onCopy,
  variant = "outline",
  size,
  ...props
}: CopyButtonProps): ReactElement {
  const { status, copy } = useCopy();
  const icons: Record<CopyStatus, LucideIcon> = { idle: CopyIcon, copied: CheckIcon, failed: failedIcon };
  const Icon = icons[status];
  const labels: Record<CopyStatus, string> = { idle: label, copied: copiedLabel, failed: failedLabel };
  const isIconOnly = size?.startsWith("icon") ?? false;
  const button = (
    <Button
      data-copy-status={status}
      // The name stays put while the outcome is announced below, so a screen reader never loses the button.
      aria-label={isIconOnly ? label : undefined}
      {...props}
      variant={variant}
      size={size}
      onClick={() => {
        void copy(typeof value === "function" ? value() : value).then(onCopy);
      }}
    >
      <Icon aria-hidden="true" data-icon={isIconOnly ? undefined : "inline-start"} />
      {isIconOnly ? null : labels[status]}
    </Button>
  );
  return (
    <>
      {isIconOnly ? (
        <Tooltip>
          <TooltipTrigger render={button} closeOnClick={false} />
          <TooltipContent side={tooltipSide}>{labels[status]}</TooltipContent>
        </Tooltip>
      ) : (
        button
      )}
      <span role="status" className="sr-only">
        {status === "idle" ? "" : labels[status]}
      </span>
    </>
  );
}

export { CopyButton };
export type { CopyButtonProps };
