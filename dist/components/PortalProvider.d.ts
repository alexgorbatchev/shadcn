import type { ReactElement, ReactNode } from "react";
import type { PortalContainer } from "../portal/types.js";
export interface IPortalProviderProps {
    container: PortalContainer;
    children: ReactNode;
}
export declare function PortalProvider({ container, children }: IPortalProviderProps): ReactElement;
