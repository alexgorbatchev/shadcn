import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { buttonVariants } from "./Button.js";
import type { VariantProps } from "class-variance-authority";
type PaginationProps = ComponentProps<"nav"> & IDensityProps;
declare function Pagination({ density, className, ...props }: PaginationProps): ReactElement;
type PaginationContentProps = ComponentProps<"ul"> & IDensityProps;
declare function PaginationContent({ density, className, ...props }: PaginationContentProps): ReactElement;
declare function PaginationItem({ className, ...props }: ComponentProps<"li">): ReactElement;
type PaginationLinkProps = {
    isActive?: boolean;
} & Pick<VariantProps<typeof buttonVariants>, "size"> & ComponentProps<"a">;
declare function PaginationLink({ analytics, density, className, isActive, size, children, ...props }: PaginationLinkProps & IDensityProps & IAnalyticsProps): ReactElement;
type PaginationDirectionProps = ComponentProps<typeof PaginationLink> & {
    text?: string;
};
declare function PaginationPrevious({ density, className, text, ...props }: PaginationDirectionProps): ReactElement;
declare function PaginationNext({ density, className, text, ...props }: PaginationDirectionProps): ReactElement;
type PaginationEllipsisProps = ComponentProps<"span"> & IDensityProps;
declare function PaginationEllipsis({ density, className, ...props }: PaginationEllipsisProps): ReactElement;
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, };
