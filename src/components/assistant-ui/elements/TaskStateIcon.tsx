import { Ban, CheckIcon, XIcon } from "lucide-react";
import { DecorativeSpinner } from "./DecorativeSpinner.js";
import { cn } from "../../../utils/cn.js";
import type { JSX } from "react";
import type { TaskCardState } from "./TaskCard.js";
type TaskStateIconProps = {
  state: TaskCardState;
};
const BOX = "flex size-4 shrink-0 items-center justify-center";
export function TaskStateIcon({ state }: TaskStateIconProps): JSX.Element {
  if (state === "done") {
    return (
      <span data-testid="TaskStateIcon" className={BOX}>
        <CheckIcon aria-hidden="true" className={cn("size-4")} />
      </span>
    );
  }
  if (state === "failed") {
    return (
      <span data-testid="TaskStateIcon" className={BOX}>
        <XIcon aria-hidden="true" className={cn("size-4", "text-destructive")} />
      </span>
    );
  }
  if (state === "cancelled") {
    return (
      <span data-testid="TaskStateIcon" className={BOX}>
        <Ban aria-hidden="true" className={cn("size-4")} />
      </span>
    );
  }
  if (state === "working") {
    return (
      <span data-testid="TaskStateIcon" className={BOX}>
        <DecorativeSpinner />
      </span>
    );
  }
  return (
    <span data-testid="TaskStateIcon" aria-hidden className={BOX}>
      <span className="size-2 rounded-full border border-muted-foreground" />
    </span>
  );
}
