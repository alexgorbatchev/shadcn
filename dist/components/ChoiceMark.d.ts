import type { ComponentProps, ReactElement } from "react";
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
export declare function RadioDot(): ReactElement;
/** The mark of a choice whose whole row or card is the control, drawn as `Checkbox` and `RadioGroupItem` draw theirs. */
export declare function ChoiceMark({ kind, state, className, ...props }: ChoiceMarkProps): ReactElement;
export {};
