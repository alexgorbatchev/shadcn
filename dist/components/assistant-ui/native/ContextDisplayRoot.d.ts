import type { ReactElement, ReactNode } from "react";
import type { TokenUsage } from "../utils/contextUsage.js";
export interface IContextDisplayRootProps {
    modelContextWindow: number;
    children: ReactNode;
    usage?: TokenUsage | undefined;
}
export declare function ContextDisplayRoot({ usage, ...props }: IContextDisplayRootProps): ReactElement;
