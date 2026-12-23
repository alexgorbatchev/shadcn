import { type IDocumentGuardProps } from "../hooks/useDocumentGuard.js";
export type ILayoutGuardProps = IDocumentGuardProps;
/** Development-only containment checks for data-layout-boundary surfaces. */
export declare function LayoutGuard({ ownerDocument }: ILayoutGuardProps): null;
