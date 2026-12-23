import type { IAnalyticsProps } from "../analytics/types.js";
import type { ComponentProps, ReactElement } from "react";
import type { Density, IDensityProps } from "../density/types.js";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps } from "class-variance-authority";
import { Button } from "./Button.js";
declare const attachmentVariants: (props?: ({
    size?: "default" | "xs" | "sm" | null | undefined;
    orientation?: "horizontal" | "vertical" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type AttachmentProps = ComponentProps<"div"> & VariantProps<typeof attachmentVariants> & IDensityProps & {
    state?: "idle" | "uploading" | "processing" | "error" | "done";
};
declare function Attachment({ density, className, state, size, orientation, ...props }: AttachmentProps): ReactElement;
declare const attachmentMediaVariants: (props?: ({
    variant?: "image" | "icon" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
type AttachmentMediaProps = ComponentProps<"div"> & VariantProps<typeof attachmentMediaVariants> & IDensityProps;
declare function AttachmentMedia({ density, className, variant, ...props }: AttachmentMediaProps): ReactElement;
type AttachmentContentProps = ComponentProps<"div"> & IDensityProps;
declare function AttachmentContent({ density, className, ...props }: AttachmentContentProps): ReactElement;
type AttachmentTitleProps = ComponentProps<"span"> & IDensityProps;
declare function AttachmentTitle({ density, className, ...props }: AttachmentTitleProps): ReactElement;
type AttachmentDescriptionProps = ComponentProps<"span"> & IDensityProps;
declare function AttachmentDescription({ density, className, ...props }: AttachmentDescriptionProps): ReactElement;
type AttachmentActionsProps = ComponentProps<"div"> & IDensityProps;
declare function AttachmentActions({ density, className, ...props }: AttachmentActionsProps): ReactElement;
declare function AttachmentAction({ className, variant, size, ...props }: ComponentProps<typeof Button>): ReactElement;
type AttachmentTriggerState = {
    slot: "attachment-trigger";
    density?: Density;
};
type AttachmentTriggerProps = IAnalyticsProps & useRender.ComponentProps<"button", AttachmentTriggerState> & IDensityProps;
declare function AttachmentTrigger({ analytics, density, className, render, type, ...props }: AttachmentTriggerProps): ReactElement;
type AttachmentGroupProps = ComponentProps<"div"> & IDensityProps;
declare function AttachmentGroup({ density, className, ...props }: AttachmentGroupProps): ReactElement;
export { Attachment, AttachmentGroup, AttachmentMedia, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentActions, AttachmentAction, AttachmentTrigger, };
