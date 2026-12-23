import type { ReactElement } from "react";
import type { IDensityProps } from "../density/types.js";
import type { ILabelValue } from "../options/types.js";
type WorkspaceSwitcherProps = IDensityProps & {
    workspaces: readonly ILabelValue[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    label?: string;
};
declare function WorkspaceSwitcher({ workspaces, value, defaultValue, onValueChange, disabled, label, density, }: WorkspaceSwitcherProps): ReactElement;
export { WorkspaceSwitcher };
export type { WorkspaceSwitcherProps };
