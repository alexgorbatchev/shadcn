import type { JSX } from "react";
import type { IOptionListOption } from "./types.js";
import { cn } from "../../../utils/cn.js";

interface IOptionTextProps {
  option: IOptionListOption;
  isPadded?: boolean;
  isReadOnly?: boolean;
}

export function OptionText({ option, isPadded = false, isReadOnly = false }: IOptionTextProps): JSX.Element {
  return (
    <span data-testid="OptionText" className={cn("flex min-w-0 flex-1 flex-col gap-0.5", isPadded && "p-2")}>
      <span className={isReadOnly ? "text-base wrap-anywhere" : "text-lg wrap-anywhere"}>{option.label}</span>
      {option.description ? (
        <span className="text-base text-muted-foreground break-words">{option.description}</span>
      ) : null}
    </span>
  );
}
