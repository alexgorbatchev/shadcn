import { type ReactElement } from "react";
import { type ComponentProps } from "react";
import { SelectionToolbarPrimitive } from "@assistant-ui/react";
type SelectionToolbarRootProps = Omit<ComponentProps<typeof SelectionToolbarPrimitive.Root>, "className" | "style">;
type SelectionToolbarQuoteProps = Omit<ComponentProps<typeof SelectionToolbarPrimitive.Quote>, "className" | "style">;
/**
 * Uses assistant-ui's native thread-scoped text selection and quote handling.
 * The upstream primitive portals into document.body; it does not support
 * PortalProvider or a styled ShadowRoot. Mount this surface in light DOM.
 */
export declare function SelectionToolbarRoot(props: SelectionToolbarRootProps): ReactElement;
export declare function SelectionToolbarQuote({ children, ...props }: SelectionToolbarQuoteProps): ReactElement;
export declare const SelectionToolbar: import("react").NamedExoticComponent<SelectionToolbarRootProps> & {
    readonly type: (props: SelectionToolbarRootProps) => ReactElement;
} & {
    Root: typeof SelectionToolbarRoot;
    Quote: typeof SelectionToolbarQuote;
};
export {};
