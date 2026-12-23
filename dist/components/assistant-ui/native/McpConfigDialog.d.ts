import type { ReactElement } from "react";
import { type ReactNode } from "react";
export declare namespace McpConfigDialog {
    type Props = {
        /** Trigger element. Defaults to a ghost button with a plug icon. */
        children?: ReactNode;
    };
}
/**
 * Drop-in MCP server configuration dialog. Lists app-defined connectors and
 * user-added custom servers, with inline auth controls and an add form.
 *
 * Mount the manager once at the root of your app, on the runtime provider
 * itself:
 * ```tsx
 * const config = AuiConfig({ mcp: McpManagerResource({ connectors }) });
 *
 * <AssistantRuntimeProvider runtime={runtime} config={config}>
 *   {children}
 * </AssistantRuntimeProvider>;
 * ```
 * then render `<McpConfigDialog />` anywhere inside it.
 */
export declare function McpConfigDialog({ children }: McpConfigDialog.Props): ReactElement;
export declare namespace McpConfigDialog {
    var displayName: string;
}
