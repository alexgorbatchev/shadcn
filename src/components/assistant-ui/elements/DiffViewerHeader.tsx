import { IconSlot } from "../../IconSlot.js";
import type { JSX } from "react";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRightIcon } from "lucide-react";
import { CopyButton } from "../../CopyButton.js";
import { cn } from "../../../utils/cn.js";
import { DiffViewerFileBadge } from "./DiffViewerFileBadge.js";
import { DiffViewerStats } from "./DiffViewerStats.js";
interface IDiffViewerHeaderProps extends ComponentProps<"div"> {
  oldName?: string | undefined;
  newName?: string | undefined;
  additions?: number | undefined;
  deletions?: number | undefined;
  showIcon?: boolean | undefined;
  showStats?: boolean | undefined;
  copyText?: string | undefined;
  copyable?: boolean | undefined;
  /** Shown between the counts and the copy button, such as how many hunks are kept. */
  children?: ReactNode;
}
export function DiffViewerHeader({
  oldName,
  newName,
  additions = 0,
  deletions = 0,
  showIcon = false,
  showStats = true,
  copyText,
  copyable = true,
  className,
  children,
  ...props
}: IDiffViewerHeaderProps): JSX.Element | null {
  if (!oldName && !newName) return null;
  const displayName = newName || oldName;
  return (
    <div
      data-testid="DiffViewerHeader"
      data-slot="diff-viewer-header"
      className={cn(
        "border-frame-edge text-muted-foreground flex min-h-control-lg items-center gap-control-gap border-b px-panel-sm font-mono text-sm font-medium",
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-1 items-baseline gap-control-gap">
        {showIcon && <DiffViewerFileBadge filename={displayName} />}
        <span className="min-w-0 flex-1 truncate text-foreground">
          {oldName && newName && oldName !== newName ? (
            <>
              <span className="text-muted-foreground">{oldName}</span>
              <IconSlot className="mx-1.5 w-auto text-muted-foreground">
                <ArrowRightIcon role="img" aria-label="renamed to" className="size-3.5 rtl:rotate-180" />
              </IconSlot>
              {newName}
            </>
          ) : (
            displayName
          )}
        </span>
        {showStats && (additions > 0 || deletions > 0) && (
          <DiffViewerStats additions={additions} deletions={deletions} />
        )}
        {children}
      </div>
      {copyable && copyText && (
        <CopyButton value={copyText} label={`Copy diff of ${displayName}`} hitArea="large" size="icon-sm" />
      )}
    </div>
  );
}
