import type { IAnalyticsProps } from "../analytics/types.js";
import { type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
interface IInlineEditProps extends IDensityProps, IAnalyticsProps {
    label: string;
    value: string;
    isDisabled?: boolean;
    shouldSelectOnMount?: boolean;
    hasChanges?: boolean;
    renderError?: (error: unknown) => ReactNode;
    onValueChange: (value: string) => void;
    onCommit: (value: string) => void | Promise<void>;
    onCancel: () => void;
}
/** A mounted edit session that inherits its text line's size; validation floats without moving adjacent content. */
export declare function InlineEdit({ analytics, label, value, density, isDisabled, shouldSelectOnMount, hasChanges, renderError, onValueChange, onCommit, onCancel, }: IInlineEditProps): ReactElement;
export {};
