import { type ComponentProps, type ReactElement } from "react";
import { Collapsible, CollapsibleContent } from "../../Collapsible.js";
type ToolDisclosureRootProps = Omit<ComponentProps<typeof Collapsible>, "render" | "onOpenChange"> & {
    frameClassName: string;
    onOpenChange?: (open: boolean) => void;
};
export declare function ToolDisclosureRoot({ frameClassName, open, defaultOpen, onOpenChange, ref, ...props }: ToolDisclosureRootProps): ReactElement;
type ToolDisclosureContentProps = Omit<ComponentProps<typeof CollapsibleContent>, "render"> & {
    frameClassName: string;
};
export declare function ToolDisclosureContent({ frameClassName, ...props }: ToolDisclosureContentProps): ReactElement;
export {};
