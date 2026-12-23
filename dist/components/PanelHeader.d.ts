import type { ComponentProps, ReactElement, ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
type PanelHeaderProps = IDensityProps & Omit<ComponentProps<"header">, "title" | "children"> & {
    /** The panel's name, rendered as its heading. */
    title: ReactNode;
    /** A count shown after the title in muted text, such as the number of comments. */
    count?: ReactNode;
    /** Heading level for the title; panels beside a page's `h1` use `h2` (the default). */
    headingLevel?: 2 | 3;
    /** Props for the heading element, such as a ref and `tabIndex` to move focus to the panel. */
    headingProps?: Omit<ComponentProps<"h2">, "children">;
    /** Icon buttons at the end of the heading row, such as close or expand. Keep them to icon-sized buttons. */
    actions?: ReactNode;
    /** The panel's primary and secondary actions, laid out as one row under the heading that wraps as a group. */
    toolbar?: ReactNode;
};
/**
 * A side panel or drawer header: one heading row with the title, an optional count and trailing icon buttons, and an
 * optional action row beneath it. Both rows use control-height bands so the heading lines up with neighbouring headers.
 */
declare function PanelHeader({ title, count, headingLevel, headingProps, actions, toolbar, density, className, ...props }: PanelHeaderProps): ReactElement;
export { PanelHeader };
export type { PanelHeaderProps };
