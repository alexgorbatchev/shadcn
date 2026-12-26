import { Button } from "../../Button.js";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "../../DropdownMenu.js";
import type { JSX } from "react";
type RegenerateMenuProps = Omit<
  ComponentProps<"div">,
  "children" | "options" | "open" | "currentId" | "onOpenChange" | "onPick"
> & {
  options: readonly IRegenerateOption[];
  open: boolean;
  currentId: string;
  onOpenChange?: (open: boolean) => void;
  onPick?: (id: string) => void;
};
import type { ComponentProps } from "react";
import { CheckIcon, RefreshCwIcon } from "lucide-react";
import { cn } from "../../../utils/cn.js";
export interface IRegenerateOption {
  id: string;
  label: string;
  detail: string;
}
export function RegenerateMenu({
  options,
  open,
  currentId,
  onOpenChange,
  onPick,
  className,
  ...props
}: RegenerateMenuProps): JSX.Element {
  return (
    <div
      data-testid="RegenerateMenu"
      data-slot="regenerate-menu"
      className={cn("flex w-full max-w-sm flex-col gap-2", className)}
      {...props}
    >
      <DropdownMenu open={open} onOpenChange={(next) => onOpenChange?.(next)}>
        <DropdownMenuTrigger
          disabled={!onOpenChange}
          render={
            <Button aria-label="Regenerate with a different model" variant="outline" size="icon" hitArea="large" />
          }
        >
          <RefreshCwIcon aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {options.map((option) => (
            <DropdownMenuItem
              key={option.id}
              description={option.detail}
              disabled={!onPick}
              onClick={() => onPick?.(option.id)}
            >
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              <span className="flex size-4 shrink-0 items-center justify-center">
                {option.id === currentId && <CheckIcon aria-hidden="true" />}
              </span>
              {option.id === currentId && <span className="sr-only">current</span>}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
