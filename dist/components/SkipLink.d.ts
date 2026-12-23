import type { ComponentProps, ReactElement } from "react";
import { ButtonLink } from "./ButtonLink.js";
type SkipLinkProps = Omit<ComponentProps<typeof ButtonLink>, "variant" | "size" | "href"> & {
    /** The id of the element to skip to. Pass `onClick` as well when the app moves focus itself. */
    targetId: string;
};
/**
 * The first stop for keyboard users: a link to the main content, hidden until it receives keyboard focus, then shown
 * as an outline button pinned to the top start corner. It jumps to `targetId`; an `onClick` that calls
 * `preventDefault` lets the app move focus itself, such as to the page's heading.
 */
declare function SkipLink({ targetId, className, children, ...props }: SkipLinkProps): ReactElement;
export { SkipLink };
export type { SkipLinkProps };
