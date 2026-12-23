import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import type { HeadingSize } from "./Heading.js";
type PageHeaderBaseProps = IDensityProps & {
    /** Context above the page title without introducing another heading. */
    eyebrow?: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
};
type PageHeaderProps = PageHeaderBaseProps & ({
    title: string;
    /** The title's visual size. Defaults to `xl`; a page's own title can take a display size such as `3xl`. */
    titleSize?: HeadingSize;
    /** Props for the title's `h1`, such as a `ref` and `tabIndex={-1}` so the app can move focus to it. */
    headingProps?: Omit<ComponentProps<"h1">, "children">;
    breadcrumbs?: ReactNode;
} | {
    /** Omit `title` when `breadcrumbs` carries the page's `h1` as its last step. */
    title?: undefined;
    titleSize?: never;
    headingProps?: never;
    breadcrumbs: ReactNode;
});
declare function PageHeader({ title, titleSize, headingProps, eyebrow, description, breadcrumbs, actions, density, }: PageHeaderProps): ReactElement;
export { PageHeader };
export type { PageHeaderProps };
