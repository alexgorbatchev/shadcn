import { type ReactNode } from "react";
interface IWrapControlTextOptions {
    /**
     * Only wrap bare text runs when mixed with a sibling element (such as an icon). Use for unframed flow labels
     * (`Label`, `FieldTitle`, `ItemTitle`) whose standalone line-height should not collapse when no icon is present.
     */
    onlyWithSiblingElement?: boolean;
    /** Keep wrapped text runs on one line with an ellipsis without collapsing sibling icons into a block span. */
    truncate?: boolean;
}
export declare function wrapControlText(content: ReactNode, options?: IWrapControlTextOptions): ReactNode;
export {};
