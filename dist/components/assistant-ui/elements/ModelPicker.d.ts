import { type ComponentProps, type JSX } from "react";
export interface IPickableModel {
    id: string;
    name: string;
    family: string;
    context: string;
    price: string;
    capabilities: readonly string[];
}
export declare function ModelPicker({ models, selectedId, onSelect, ...props }: IModelPickerProps): JSX.Element;
interface IModelPickerProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "onSelect"> {
    models: readonly IPickableModel[];
    selectedId: string;
    onSelect?: (id: string) => void;
}
export {};
