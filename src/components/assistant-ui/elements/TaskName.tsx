import type { JSX } from "react";

interface ITaskNameProps {
  label: string;
  /** Secondary text, such as the agent that runs the task. */
  meta?: string | undefined;
}

/** A task's name with its agent at the end of the line. The agent moves below the name before the name is cut. */
export function TaskName({ label, meta }: ITaskNameProps): JSX.Element {
  return (
    <span data-testid="TaskName" className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5">
      <span className="min-w-0 grow truncate font-medium">{label}</span>
      {meta !== undefined && <span className="min-w-0 truncate text-sm text-muted-foreground">{meta}</span>}
    </span>
  );
}
