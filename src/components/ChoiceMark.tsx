import type { ComponentProps, ReactElement } from "react";
import { CheckIcon } from "lucide-react";
import { cn } from "../utils/cn.js";
import { checkboxMarkClasses, radioMarkClasses } from "./choiceClasses.js";

interface IChoiceMarkState {
  checked: boolean;
  disabled?: boolean;
  readOnly?: boolean;
}

type ChoiceMarkProps = ComponentProps<"span"> & {
  /** `radio` for a choice of one, `checkbox` for a choice of any. */
  kind: "radio" | "checkbox";
  state: IChoiceMarkState;
};

/** The dot inside a chosen radio mark. */
export function RadioDot(): ReactElement {
  return <span className="size-2 rounded-full bg-current" />;
}

/** The mark of a choice whose whole row or card is the control, drawn as `Checkbox` and `RadioGroupItem` draw theirs. */
export function ChoiceMark({ kind, state, className, ...props }: ChoiceMarkProps): ReactElement {
  return (
    <span
      aria-hidden="true"
      {...props}
      data-checked={state.checked ? "" : undefined}
      data-disabled={state.disabled ? "" : undefined}
      data-readonly={state.readOnly ? "" : undefined}
      className={cn(kind === "radio" ? radioMarkClasses : checkboxMarkClasses, className)}
    >
      {state.checked && (kind === "radio" ? <RadioDot /> : <CheckIcon />)}
    </span>
  );
}
