import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { RotateCcwIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { mono } from "./constants.js";
import { paper } from "./constants.js";
import { RowIcon } from "./RowIcon.js";
export interface ICheckpoint {
  id: string;
  label: string;
  at: string;
  files: number;
}
export function CheckpointHistory({
  checkpoints,
  currentId,
  onRestore,
  ...props
}: ICheckpointHistoryProps): JSX.Element {
  const currentIndex = checkpoints.findIndex((checkpoint) => checkpoint.id === currentId);
  return (
    <div
      data-testid="CheckpointHistory"
      data-slot="checkpoint-history"
      className={cn(paper, "flex w-full max-w-sm flex-col gap-1 rounded-md p-3")}
      {...props}
    >
      <span className="px-1.5 pb-1 text-base font-medium">Checkpoints</span>

      {checkpoints.map((checkpoint, i) => {
        const ahead = currentIndex >= 0 && i > currentIndex;
        const current = checkpoint.id === currentId;
        return (
          <div
            key={checkpoint.id}
            className={cn(
              "group flex items-start gap-2.5 rounded-md px-1.5 py-1.5 transition-colors",
              current ? "bg-foreground/[0.05]" : "hover:bg-foreground/[0.03]",
            )}
          >
            <RowIcon text="base" aria-hidden>
              <span
                className={cn(
                  "size-2 rounded-full",
                  current ? "bg-primary" : ahead ? "border border-muted-foreground" : "bg-muted-foreground",
                )}
              />
            </RowIcon>

            <span className="flex min-w-0 flex-1 flex-col">
              <span className={cn("truncate text-base", ahead && "text-foreground/85")}>{checkpoint.label}</span>
              <span className={cn(mono, "text-muted-foreground")}>
                {checkpoint.at} · {checkpoint.files} files
              </span>
            </span>

            {current ? (
              <span className="shrink-0 text-base">
                <span className={cn(mono, "text-muted-foreground")}>current</span>
              </span>
            ) : onRestore ? (
              <Button
                type="button"
                variant="ghost"
                className="self-center"
                aria-label={`Restore to ${checkpoint.label}`}
                onClick={() => onRestore(checkpoint.id)}
              >
                <RotateCcwIcon aria-hidden="true" data-icon="inline-start" />
                Restore
              </Button>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
interface ICheckpointHistoryProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "checkpoints" | "currentId" | "onRestore">,
  "className" | "style"
> {
  checkpoints: readonly ICheckpoint[];
  currentId: string;
  onRestore?: (id: string) => void;
}
