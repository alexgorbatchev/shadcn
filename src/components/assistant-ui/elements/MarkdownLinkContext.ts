import { createContext, type MouseEvent } from "react";

export type MarkdownLinkHandler = (href: string, event: MouseEvent<HTMLAnchorElement>) => void;

/** What the app does when a link in a reply is followed. */
export const MarkdownLinkContext = createContext<MarkdownLinkHandler | undefined>(undefined);
