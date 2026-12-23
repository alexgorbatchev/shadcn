import type { MouseEvent } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
type LinkClickHandler = (event: MouseEvent<HTMLAnchorElement>) => void;
/**
 * Tracks link activation. Client routers call the link's click handler and then prevent the default action to
 * navigate without a document load, so a link rendered through `render` reads cancellation when this handler runs
 * instead of after the dispatch. Handlers on the rendered element run first and can still cancel.
 */
export declare function useLinkAnalyticsCallback(component: string, analytics: IAnalyticsProps["analytics"], callback: LinkClickHandler | undefined, isRendered: boolean): LinkClickHandler;
export {};
