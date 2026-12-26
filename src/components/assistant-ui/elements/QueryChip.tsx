import type { JSX, ReactNode } from "react";
import { IconSlot } from "../../IconSlot.js";
interface IQueryChipProps {
  icon: ReactNode;
  children: string;
}

/** The query a search ran with, its icon on the first line however long the query is. */
export function QueryChip({ icon, children }: IQueryChipProps): JSX.Element {
  return (
    <span
      data-testid="QueryChip"
      className="inline-flex w-fit max-w-full items-start gap-1.5 rounded-sm bg-secondary px-3 py-1.5 text-sm text-muted-foreground"
    >
      <IconSlot>{icon}</IconSlot>
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </span>
  );
}
