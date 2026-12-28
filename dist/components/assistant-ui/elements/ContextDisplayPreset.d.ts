import type { ComponentProps, ComponentType, ReactElement } from "react";
import { type IContextDisplayRootProps, type IPresetProps } from "./ContextDisplayRoot.js";
import { ContextDisplayValue } from "./ContextDisplayValue.js";
interface IContextDisplayPresetProps extends IPresetProps {
    root?: ComponentType<IContextDisplayRootProps>;
    variant: ComponentProps<typeof ContextDisplayValue>["variant"];
}
export declare function ContextDisplayPreset({ root: Root, variant, side, ...props }: IContextDisplayPresetProps): ReactElement;
export {};
