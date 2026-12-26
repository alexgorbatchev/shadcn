import { Button } from "../../Button.js";
import { DecorativeSpinner } from "./DecorativeSpinner.js";
import type { JSX } from "react";
type ToolErrorProps = Omit<
  ComponentProps<"div">,
  "children" | "name" | "target" | "message" | "attempt" | "maxAttempts" | "retrying" | "onRetry" | "onSkip"
> & {
  name: string;
  target: string;
  message: string;
  attempt: number;
  maxAttempts: number;
  retrying: boolean;
  onRetry?: () => void;
  onSkip?: () => void;
};
import type { ComponentProps } from "react";
import { AlertCircleIcon, RotateCcwIcon, SkipForwardIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { card, field, mono } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export function ToolError({
  name,
  target,
  message,
  attempt,
  maxAttempts,
  retrying,
  onRetry,
  onSkip,
  className,
  ...props
}: ToolErrorProps): JSX.Element {
  return (
    <div data-testid="ToolError" data-slot="tool-error" className={cn(card, "max-w-sm gap-3", className)} {...props}>
      <div className="flex items-baseline gap-2.5">
        <IconSlot text="base">
          <AlertCircleIcon aria-hidden="true" className="size-4 text-destructive" />
        </IconSlot>
        <span className={cn(mono, "text-muted-foreground min-w-0 wrap-anywhere")}>{name}</span>
        <span className="text-foreground min-w-0 flex-1 truncate text-base">{target}</span>
        <span className={cn(mono, "text-muted-foreground shrink-0 tabular-nums")}>
          {attempt}/{maxAttempts}
        </span>
      </div>

      <div className={cn(field, "rounded-md px-3 py-2 font-mono text-sm leading-relaxed break-words text-destructive")}>
        {message}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2">
        <Button type="button" onClick={onSkip} disabled={!onSkip} variant="ghost">
          <SkipForwardIcon aria-hidden="true" data-icon="inline-start" className="rtl:rotate-180" />
          Skip
        </Button>
        <Button type="button" onClick={onRetry} disabled={retrying} variant="ghost">
          {retrying ? (
            <DecorativeSpinner data-icon="inline-start" />
          ) : (
            <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
          )}
          {retrying ? "Retrying" : "Retry"}
        </Button>
      </div>
    </div>
  );
}
