import { type ReactElement } from "react";
import { type ComponentProps } from "react";
import { ComposerPrimitive } from "@assistant-ui/react";
type ComposerQuotePreviewRootProps = Omit<ComponentProps<typeof ComposerPrimitive.Quote>, "className" | "style">;
type ComposerQuotePreviewTextProps = Omit<ComponentProps<typeof ComposerPrimitive.QuoteText>, "className" | "style">;
type ComposerQuotePreviewDismissProps = Omit<ComponentProps<typeof ComposerPrimitive.QuoteDismiss>, "className" | "style">;
export declare function ComposerQuotePreviewRoot(props: ComposerQuotePreviewRootProps): ReactElement;
export declare function ComposerQuotePreviewIcon(): ReactElement;
export declare function ComposerQuotePreviewText(props: ComposerQuotePreviewTextProps): ReactElement;
export declare function ComposerQuotePreviewDismiss({ children, ...props }: ComposerQuotePreviewDismissProps): ReactElement;
export declare const ComposerQuotePreview: import("react").NamedExoticComponent<ComposerQuotePreviewRootProps> & {
    readonly type: (props: ComposerQuotePreviewRootProps) => ReactElement;
} & {
    Root: typeof ComposerQuotePreviewRoot;
    Icon: typeof ComposerQuotePreviewIcon;
    Text: typeof ComposerQuotePreviewText;
    Dismiss: typeof ComposerQuotePreviewDismiss;
};
export {};
