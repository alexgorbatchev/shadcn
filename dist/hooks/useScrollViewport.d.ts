/**
 * Returns the element that scrolls the calling component: the viewport of the nearest `ScrollArea`, which includes
 * `AppShell`'s scrolling content. It is `null` outside a scroll area and during the first render, before the viewport
 * mounts; the component renders again once it does.
 */
export declare function useScrollViewport(): HTMLElement | null;
