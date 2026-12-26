import type { JSX } from "react";

interface ITaskNameProps {
  label: string;
  /** Secondary text, such as the agent that runs the task. */
  meta?: string | undefined;
}

/** The agent moves to a new line first. Longer names wrap so their distinguishing suffix stays visible. */
export function TaskName({ label, meta }: ITaskNameProps): JSX.Element {
  return (
    <span data-testid="TaskName" className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5">
      <span className="min-w-0 grow text-pretty font-medium wrap-anywhere">{label}</span>
      {meta !== undefined && <span className="min-w-0 text-sm wrap-anywhere text-muted-foreground">{meta}</span>}
    </span>
  );
}
