import type { JSX } from "react";
type QuoteReplyProps = Omit<ComponentProps<"div">, "children" | "before" | "selection" | "after" | "actions" | "toolbarVisible" | "quoted" | "onAction"> & {
    before: string;
    selection: string;
    after: string;
    actions: readonly IQuoteAction[];
    toolbarVisible: boolean;
    quoted?: string;
    onAction?: (key: string) => void;
};
import type { ComponentProps } from "react";
export interface IQuoteAction {
    key: string;
    label: string;
    icon: "quote" | "explain" | "rewrite";
}
export declare function QuoteReply({ before, selection, after, actions, toolbarVisible, quoted, onAction, className, ...props }: QuoteReplyProps): JSX.Element;
export {};
