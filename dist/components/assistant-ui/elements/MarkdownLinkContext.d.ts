import { type MouseEvent } from "react";
export type MarkdownLinkHandler = (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
/** What the app does when a link in a reply is followed. */
export declare const MarkdownLinkContext: import("react").Context<MarkdownLinkHandler | undefined>;
