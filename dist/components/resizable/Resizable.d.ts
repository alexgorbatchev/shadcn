import type { IAnalyticsProps } from "../../analytics/types.js";
import type { ReactElement } from "react";
import type { GroupProps, PanelProps, SeparatorProps } from "react-resizable-panels";
declare function Resizable({ analytics, className, style, ...props }: GroupProps & IAnalyticsProps): ReactElement;
declare function ResizablePanel({ style, ...props }: PanelProps): ReactElement;
type ResizableHandleProps = SeparatorProps & {
    withHandle?: boolean;
    thickness?: "default" | "strong";
};
declare function ResizableHandle({ withHandle, thickness, className, children, ...props }: ResizableHandleProps): ReactElement;
export { Resizable, Resizable as ResizablePanelGroup, ResizablePanel, ResizableHandle };
