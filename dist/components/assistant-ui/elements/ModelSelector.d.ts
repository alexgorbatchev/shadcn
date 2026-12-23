import type { ReactElement } from "react";
import { type IModelSelectorRootProps } from "./ModelSelectorRoot.js";
import { type IModelSelectorTriggerProps } from "./ModelSelectorTrigger.js";
import { type IModelSelectorContentProps } from "./ModelSelectorContent.js";
export interface IModelSelectorProps extends Omit<IModelSelectorRootProps, "children">, Pick<IModelSelectorTriggerProps, "variant" | "size"> {
    searchable?: boolean;
    align?: IModelSelectorContentProps["align"];
}
export declare function ModelSelector({ searchable, variant, size, align, ...props }: IModelSelectorProps): ReactElement;
