import { Ban, CheckIcon, CircleAlertIcon, XIcon } from "lucide-react";
import type { JSX } from "react";
import { DecorativeSpinner } from "./DecorativeSpinner.js";
import type { TaskCardState } from "./TaskCard.js";

type TaskStateIconProps = {
  /** State of a task, plan step, job, run or todo. `partial` is a finished job that did only part of its work. */
  state: TaskCardState | "partial";
};

function StateGlyph({ state }: TaskStateIconProps): JSX.Element {
  switch (state) {
    case "done":
      return <CheckIcon className="size-4 text-success" />;
    case "failed":
      return <XIcon className="size-4 text-destructive" />;
    case "partial":
      return <CircleAlertIcon className="size-4 text-warning" />;
    case "cancelled":
      return <Ban className="size-4 text-muted-foreground" />;
    case "working":
      return <DecorativeSpinner />;
    case "waiting":
      return <span className="size-2 rounded-full border border-muted-foreground" />;
  }
}

/**
 * The one marker for a finished, running, waiting, failed or cancelled piece of work. It is decorative: name the state in
 * text beside it. Wrap it in `IconSlot` where the text can wrap, so the marker stays on the first line.
 */
export function TaskStateIcon({ state }: TaskStateIconProps): JSX.Element {
  return (
    <span
      data-testid="TaskStateIcon"
      data-state={state}
      aria-hidden="true"
      className="flex size-4 shrink-0 items-center justify-center"
    >
      <StateGlyph state={state} />
    </span>
  );
}
