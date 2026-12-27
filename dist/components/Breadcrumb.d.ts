import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { type ComponentProps, type ReactElement } from "react";
import { useRender } from "@base-ui/react/use-render";
import type { HeadingSize } from "./Heading.js";
type BreadcrumbProps = ComponentProps<"nav"> & IDensityProps;
declare function Breadcrumb({ density, className, ...props }: BreadcrumbProps): ReactElement;
/** A trail has no landing page title to match. */
type BreadcrumbListSize = Exclude<HeadingSize, "display">;
type BreadcrumbListProps = ComponentProps<"ol"> & IDensityProps & {
    /** Text size of the trail. Defaults to `sm`; set to match `Heading` when the final step is an inline page title. */
    size?: BreadcrumbListSize;
    /**
     * `wrap` (the default) lets a long path break onto more lines. `truncate` keeps the path on one line: the longest
     * steps give up width first and end in an ellipsis, and the last step, the current page, is cut only when nothing else
     * can give way. A step whose content is plain text shows it in full as its `title`; give any other step its own.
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
