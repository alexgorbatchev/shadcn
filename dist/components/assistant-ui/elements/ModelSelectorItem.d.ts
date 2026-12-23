import type { ComponentProps, ReactElement } from "react";
import { CommandItem } from "../../command/Command.js";
import type { ModelOption } from "../utils/modelSelection.js";
export interface IModelSelectorItemProps extends Omit<ComponentProps<typeof CommandItem>, "value" | "isChecked"> {
    model: ModelOption;
}
export declare function ModelSelectorItem({ model, children, onSelect, ...props }: IModelSelectorItemProps): ReactElement;
