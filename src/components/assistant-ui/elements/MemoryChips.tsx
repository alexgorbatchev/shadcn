import { IconText } from "../../IconText.js";
import { Button } from "../../Button.js";
import type { JSX } from "react";
import type { ComponentProps } from "react";
import { BrainIcon, XIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
import { field } from "./constants.js";
export type MemoryChange = "added" | "updated" | "existing";
export interface IMemoryChip {
  id: string;
  text: string;
  change: MemoryChange;
}
const MEMORY_CHANGE_LABEL: Record<MemoryChange, string> = { added: "Added", updated: "Updated", existing: "Saved" };

export function MemoryChips({ chips, onForget, ...props }: IMemoryChipsProps): JSX.Element {
  const changeCount = chips.filter((chip) => chip.change !== "existing").length;
  return (
    <div
      data-testid="MemoryChips"
      data-slot="memory-chips"
      className={cn("flex w-full max-w-sm flex-col gap-2")}
      {...props}
    >
      <IconText
        inline={false}
        line="text"
        gap="sm"
        startEnhancer={<BrainIcon aria-hidden="true" className="size-4 text-foreground" />}
        className="text-sm text-muted-foreground"
      >
        {changeCount === 0 ? "Memory" : `Memory · ${changeCount} ${changeCount === 1 ? "change" : "changes"}`}
      </IconText>

      <div className="flex flex-wrap gap-1.5">
        {chips.map((chip) => (
          <span
            key={chip.id}
            className={cn(
              "fade-in animate-in fill-mode-both flex max-w-full items-start gap-1 rounded-sm border py-1 text-sm duration-300",
              onForget ? "ps-2 pe-1" : "px-2",
              chip.change === "existing"
                ? cn(field, "text-muted-foreground")
                : "border-transparent bg-primary/15 text-primary",
            )}
          >
            <span className="min-w-0 break-words">
              <span className="font-medium text-foreground">{MEMORY_CHANGE_LABEL[chip.change]}: </span>
              {chip.text}
            </span>
            {onForget && (
              <Button
                type="button"
                aria-label={`Forget "${chip.text}"`}
                onClick={() => onForget(chip.id)}
                variant="outline"
                size="icon-xs"
                className="size-[1lh]"
              >
                <XIcon aria-hidden="true" className="size-3.5" />
              </Button>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
interface IMemoryChipsProps extends Omit<
  Omit<ComponentProps<"div">, "children" | "chips" | "onForget">,
  "className" | "style"
> {
  chips: readonly IMemoryChip[];
  onForget?: (id: string) => void;
}
