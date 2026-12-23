import { type IDocumentGuardProps } from "../hooks/useDocumentGuard.js";
export type IScrollGuardProps = IDocumentGuardProps;
/** Development-only errors for user-scrollable overflow on elements marked data-scroll="none". */
export declare function ScrollGuard({ ownerDocument }: IScrollGuardProps): null;
