import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import type { ComponentProps, ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { HeadingSize } from "./Heading.js";
type BreadcrumbProps = ComponentProps<"nav"> & IDensityProps;
declare function Breadcrumb({ density, className, ...props }: BreadcrumbProps): ReactElement;
type BreadcrumbListProps = ComponentProps<"ol"> & IDensityProps & {
    /** Text size of the trail. Defaults to `sm`; set to match `Heading` when the final step is an inline page title. */
    size?: HeadingSize;
    /**
     * `wrap` (the default) lets a long path break onto more lines. `truncate` keeps the path on one line: every item
     * shrinks and ends in an ellipsis, longer items giving up more width, while separators keep their size. Give each
     * truncated item its full text as a tooltip or accessible name.
     */
    overflow?: "wrap" | "truncate";
};
declare function BreadcrumbList({ density, size, overflow, className, ...props }: BreadcrumbListProps): ReactElement;
type BreadcrumbItemProps = ComponentProps<"li"> & IDensityProps;
declare function BreadcrumbItem({ density, className, ...props }: BreadcrumbItemProps): ReactElement;
type BreadcrumbLinkProps = IAnalyticsProps & useRender.ComponentProps<"a"> & IDensityProps;
declare function BreadcrumbLink({ analytics, density, className, render, ...props }: BreadcrumbLinkProps): ReactElement;
type BreadcrumbPageProps = useRender.ComponentProps<"span"> & IDensityProps;
declare function BreadcrumbPage({ density, className, render, ...props }: BreadcrumbPageProps): ReactElement;
type BreadcrumbSeparatorProps = ComponentProps<"li"> & IDensityProps;
declare function BreadcrumbSeparator({ density, children, className, ...props }: BreadcrumbSeparatorProps): ReactElement;
type BreadcrumbEllipsisProps = ComponentProps<"span"> & IDensityProps;
declare function BreadcrumbEllipsis({ density, className, ...props }: BreadcrumbEllipsisProps): ReactElement;
export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, };
