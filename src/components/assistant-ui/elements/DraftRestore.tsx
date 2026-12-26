import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { PencilLineIcon, RotateCcwIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { paper } from "./constants.js";
import { IconSlot } from "../../IconSlot.js";
export function DraftRestore({ draft, savedAt, onRestore, onDiscard, ...props }: IDraftRestoreProps): JSX.Element {
  return (
    <div
      data-testid="DraftRestore"
      data-slot="draft-restore"
      className={cn(
        paper,
        "fade-in slide-in-from-bottom-1 animate-in flex w-full max-w-sm flex-wrap items-center justify-end gap-x-2.5 gap-y-2 rounded-md p-panel-sm duration-300",
      )}
      {...props}
    >
      <div className="flex min-w-0 flex-[1_1_12rem] items-start gap-2.5">
        <IconSlot text="base">
          <PencilLineIcon aria-hidden="true" className="size-4" />
        </IconSlot>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-base text-foreground">{draft}</span>
          <span className={"truncate text-sm text-muted-foreground"}>unsent draft · {savedAt}</span>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        <Button type="button" onClick={onRestore} disabled={!onRestore} variant="outline">
          <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
          Restore
        </Button>
        <Button
          type="button"
          aria-label="Discard the draft"
          onClick={onDiscard}
          disabled={!onDiscard}
          variant="ghost"
          size="icon"
        >
          <XIcon aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
interface IDraftRestoreProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "draft" | "savedAt" | "onRestore" | "onDiscard">,
  "className" | "style"
> {
  draft: string;
  savedAt: string;
  onRestore?: () => void;
  onDiscard?: () => void;
}
