import { type MCPConnectionState } from "@assistant-ui/react-mcp";
export declare const FOCUSABLE_SELECTOR = "button:not([disabled]), a[href]";
export declare const firstFocusable: (element: Element | null | undefined) => HTMLElement | null | undefined;
export declare const indexOfServer: (list: Element, element: Element) => number;
export declare const isFocusLost: () => boolean;
export declare const STATUS_LABEL: Record<MCPConnectionState, string>;
