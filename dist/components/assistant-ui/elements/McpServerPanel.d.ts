import type { JSX, ComponentProps } from "react";
export type McpServerStatus = "connected" | "connecting" | "needs-auth" | "failed";
export interface IMcpServer {
    id: string;
    name: string;
    transport: string;
    status: McpServerStatus;
    tools: readonly string[];
}
export declare function McpServerPanel({ servers, expandedId, onToggle, onAuthorize, ...props }: IMcpServerPanelProps): JSX.Element;
interface IMcpServerPanelProps extends Omit<ComponentProps<"div">, "children" | "className" | "style" | "onToggle"> {
    servers: readonly IMcpServer[];
    expandedId?: string;
    onToggle?: (id: string) => void;
    onAuthorize?: (id: string) => void;
}
export {};
