import { type ReactElement } from "react";
import { type ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import { type SourceMessagePartComponent } from "@assistant-ui/react";
type SourceIconContract = ComponentProps<"span"> & {
    url: string;
    faviconUrl?: ((domain: string) => string) | undefined;
};
export declare const sourceVariants: (props?: ({
    variant?: "outline" | "secondary" | "ghost" | "destructive" | "success" | "warning" | "info" | "muted" | null | undefined;
    size?: "default" | "sm" | "lg" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare const SourceIcon: import("react").ForwardRefExoticComponent<Omit<SourceIconContract, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
export declare function SourceTitle({ className, ...props }: ComponentProps<"span">): ReactElement;
export type SourceProps = ComponentProps<"a"> & VariantProps<typeof sourceVariants>;
export declare function Source({ className, variant, size, target, rel, ...props }: SourceProps): ReactElement;
export declare const Sources: import("react").NamedExoticComponent<({
    readonly type: "source";
    readonly sourceType: "url";
    readonly id: string;
    readonly url: string;
    readonly title?: string;
    readonly providerMetadata?: import("@assistant-ui/react").SourceProviderMetadata;
    readonly parentId?: string;
} & {
    readonly status: import("@assistant-ui/react").MessagePartStatus | import("@assistant-ui/react").ToolCallMessagePartStatus;
}) | ({
    readonly type: "source";
    readonly sourceType: "document";
    readonly id: string;
    readonly url?: undefined;
    readonly title: string;
    readonly mediaType: string;
    readonly filename?: string;
    readonly providerMetadata?: import("@assistant-ui/react").SourceProviderMetadata;
    readonly parentId?: string;
} & {
    readonly status: import("@assistant-ui/react").MessagePartStatus | import("@assistant-ui/react").ToolCallMessagePartStatus;
})> & {
    readonly type: (part: ComponentProps<SourceMessagePartComponent>) => ReactElement | null;
} & {
    Root: typeof Source;
    Icon: import("react").ForwardRefExoticComponent<Omit<SourceIconContract, "ref"> & import("react").RefAttributes<HTMLSpanElement>>;
    Title: typeof SourceTitle;
};
export {};
