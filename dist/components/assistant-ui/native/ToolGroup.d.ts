import type { ReactElement, ReactNode } from "react";
import { toolGroupVariants } from "./constants.js";
import { type ComponentProps } from "react";
import { type PropsWithChildren } from "react";
import { type VariantProps } from "class-variance-authority";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../../Collapsible.js";
type ToolGroupTriggerProps = ComponentProps<typeof CollapsibleTrigger> & {
    count: number;
    active?: boolean;
    /** Says what the calls did in place of how many there were. */
    label?: ReactNode;
    /** Stands before the label while the calls are not running. */
    icon?: ReactNode;
};
type ToolGroupContract = {
    startIndex: number;
    endIndex: number;
};
export type ToolGroupRootProps = Omit<ComponentProps<typeof Collapsible>, "open" | "onOpenChange"> & VariantProps<typeof toolGroupVariants> & {
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    defaultOpen?: boolean;
};
export declare function ToolGroupRoot({ variant, ...props }: ToolGroupRootProps): ReactElement;
export declare function ToolGroupTrigger({ count, active, label, icon, ...props }: ToolGroupTriggerProps): ReactElement;
export declare function ToolGroupContent({ children, ...props }: ComponentProps<typeof CollapsibleContent>): ReactElement;
/**
 * @deprecated This wrapper targets the legacy `components.ToolGroup` prop
 * on `<MessagePrimitive.Parts>`. Use `<MessagePrimitive.GroupedParts>` with
 * a `groupBy` returning `"group-tool"` and compose `ToolGroupRoot` /
 * `ToolGroupTrigger` / `ToolGroupContent` directly. See `thread.tsx`.
 */
export declare const ToolGroup: import("react").NamedExoticComponent<ToolGroupContract & {
    children?: ReactNode | undefined;
}> & {
    readonly type: ({ children, startIndex, endIndex }: PropsWithChildren<ToolGroupContract>) => ReactElement;
} & {
    Root: typeof ToolGroupRoot;
    Trigger: typeof ToolGroupTrigger;
    Content: typeof ToolGroupContent;
};
export {};
