import type { ReactElement } from "react";
import { ThreadListPrimitive } from "@assistant-ui/react";
import { type ComponentPropsWithoutRef } from "react";
type ThreadListItemsProps = ComponentPropsWithoutRef<"div"> & {
    searchQuery?: string;
};
export declare function ThreadList(): ReactElement;
export declare const ThreadListSearch: import("react").ForwardRefExoticComponent<Omit<Omit<import("../../analytics/index.js").IAnalyticsProps & import("@base-ui/react").InputProps & import("../../../index.js").IDensityProps, "ref">, "onChange" | "value"> & {
    value: string;
    onValueChange: (value: string) => void;
} & import("react").RefAttributes<HTMLInputElement>>;
export declare function ThreadListRoot({ className, ...props }: ComponentPropsWithoutRef<typeof ThreadListPrimitive.Root>): ReactElement;
export declare function ThreadListItems({ className, searchQuery, ...props }: ThreadListItemsProps): ReactElement;
export declare const ThreadListNew: import("react").ForwardRefExoticComponent<Omit<import("../../analytics/index.js").IAnalyticsProps & import("@base-ui/react").ButtonProps & import("class-variance-authority").VariantProps<(props?: ({
    truncate?: boolean | null | undefined;
    fullWidth?: boolean | null | undefined;
    align?: "end" | "start" | "center" | null | undefined;
    variant?: "link" | "default" | "plain" | "pad" | "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | null | undefined;
    hitArea?: "control" | "large" | null | undefined;
    size?: "content" | "default" | "inline" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string> & import("../../../index.js").IDensityProps & {
    disabledReason?: string;
    loading?: boolean;
    hitArea?: "control" | "large";
}, "ref"> & {
    labelClassName?: string;
} & import("react").RefAttributes<HTMLButtonElement>>;
export declare function ThreadListItem(): ReactElement;
export {};
