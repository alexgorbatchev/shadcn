import type { IAnalyticsProps } from "../analytics/types.js";
import type { ComponentProps, MouseEvent, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
type ToastPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";
interface IToastOffset {
    top?: string | number;
    right?: string | number;
    bottom?: string | number;
    left?: string | number;
}
type ToastOffset = string | number | IToastOffset;
type ToastType = "default" | "success" | "info" | "warning" | "error" | "loading";
interface IToastActionConfig {
    label: ReactNode;
    onClick: (event: MouseEvent<HTMLButtonElement>) => void;
}
interface IToastOptions {
    id?: string;
    description?: ReactNode;
    type?: ToastType;
    /** Milliseconds before auto-dismissing. Pass `0` or `Infinity` to keep the toast open until dismissed. */
    timeout?: number;
    priority?: "low" | "high";
    action?: IToastActionConfig;
    cancel?: IToastActionConfig;
    /** Overrides the toaster's default `closeButton` visibility for this toast. */
    closeButton?: boolean;
    onClose?: () => void;
    onRemove?: () => void;
}
interface IToastUpdateOptions extends Omit<IToastOptions, "id"> {
    title?: ReactNode;
}
type ToastPromiseEntry<Value = never> = ReactNode | IToastUpdateOptions | ((value: Value) => ReactNode | IToastUpdateOptions);
interface IToastPromiseOptions<Value> {
    loading: ReactNode | IToastUpdateOptions;
    success: ToastPromiseEntry<Value>;
    error: ToastPromiseEntry<unknown>;
}
interface IToastFunction {
    (title: ReactNode, options?: IToastOptions): string;
    success: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
    info: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
    warning: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
    error: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
    loading: (title: ReactNode, options?: Omit<IToastOptions, "type">) => string;
    promise: <Value>(promise: Promise<Value>, options: IToastPromiseOptions<Value>) => Promise<Value>;
    update: (id: string, options: IToastUpdateOptions) => void;
    dismiss: (id?: string) => void;
}
declare const toast: IToastFunction;
declare function ToastProvider(props: ToastPrimitive.Provider.Props): ReactElement;
declare function ToastPortal({ container, ref, children, ...props }: ToastPrimitive.Portal.Props): ReactElement;
type ToastViewportProps = ToastPrimitive.Viewport.Props & IDensityProps & {
    position?: ToastPosition;
    offset?: ToastOffset;
    mobileOffset?: ToastOffset;
    /**
     * Render the viewport as a polite live region. Defaults to true. Pass false when the application
     * announces each toast through its own live region, so screen readers hear it once.
     */
    live?: boolean;
};
declare function ToastViewport({ density, dir, position, offset, mobileOffset, live, className, style, ...props }: ToastViewportProps): ReactElement;
type ToastProps = ToastPrimitive.Root.Props & IDensityProps;
declare function Toast({ density, className, ...props }: ToastProps): ReactElement;
declare function ToastContent({ className, ...props }: ToastPrimitive.Content.Props): ReactElement;
declare function ToastTitle({ className, ...props }: ToastPrimitive.Title.Props): ReactElement;
declare function ToastDescription({ className, ...props }: ToastPrimitive.Description.Props): ReactElement;
declare function ToastAction({ analytics, className, render, ...props }: ToastPrimitive.Action.Props & IAnalyticsProps): ReactElement;
declare function ToastClose({ analytics, className, children, render, ...props }: ToastPrimitive.Close.Props & IAnalyticsProps): ReactElement;
declare function ToastFooter({ className, ...props }: ComponentProps<"div">): ReactElement;
type IToastToasterProps = ToastPrimitive.Provider.Props & IDensityProps & {
    position?: ToastPosition;
    offset?: ToastOffset;
    mobileOffset?: ToastOffset;
    /** Show the top-right dismiss control on each toast. Defaults to true. */
    closeButton?: boolean;
    /**
     * Render the notifications region as a polite live region. Defaults to true. Pass false when the
     * application announces each toast through its own live region, so screen readers hear it once.
     */
    live?: boolean;
    /** Accessible name for the notifications region. Defaults to "Notifications". */
    label?: string;
    viewportClassName?: ToastViewportProps["className"];
};
declare function ToastToaster({ children, density, position, offset, mobileOffset, closeButton, live, label, viewportClassName, toastManager, ...props }: IToastToasterProps): ReactElement;
declare const createToastManager: typeof ToastPrimitive.createToastManager;
export { Toast, ToastToaster, ToastProvider, ToastPortal, ToastViewport, ToastContent, ToastFooter, ToastTitle, ToastDescription, ToastAction, ToastClose, createToastManager, toast, };
export type { IToastActionConfig, IToastOffset, IToastOptions, IToastPromiseOptions, IToastToasterProps, IToastUpdateOptions, ToastOffset, ToastPosition, ToastType, };
