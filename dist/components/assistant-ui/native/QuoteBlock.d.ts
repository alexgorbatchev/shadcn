import { type ReactElement } from "react";
import { type ComponentProps } from "react";
import { type QuoteMessagePartComponent } from "@assistant-ui/react";
type QuoteBlockRootProps = Omit<ComponentProps<"blockquote">, "className" | "style">;
type QuoteBlockTextProps = Omit<ComponentProps<"p">, "className" | "style">;
export declare function QuoteBlockRoot(props: QuoteBlockRootProps): ReactElement;
export declare function QuoteBlockIcon(): ReactElement;
export declare function QuoteBlockText(props: QuoteBlockTextProps): ReactElement;
export declare const QuoteBlock: import("react").NamedExoticComponent<import("@assistant-ui/react").QuoteInfo> & {
    readonly type: ({ text }: ComponentProps<QuoteMessagePartComponent>) => ReactElement;
} & {
    Root: typeof QuoteBlockRoot;
    Icon: typeof QuoteBlockIcon;
    Text: typeof QuoteBlockText;
};
export {};
