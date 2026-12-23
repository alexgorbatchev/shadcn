import { type ChangeEventHandler, type FocusEventHandler } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
interface IInputHandlers<Element extends HTMLElement> {
    onChange?: ChangeEventHandler<Element>;
    onBlur?: FocusEventHandler<Element>;
}
export declare function useAnalyticsInput<Element extends HTMLElement>(component: string, analytics: IAnalyticsProps["analytics"], handlers: IInputHandlers<Element>): Required<IInputHandlers<Element>>;
export {};
