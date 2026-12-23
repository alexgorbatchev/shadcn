import { type ReactElement, type ReactNode } from "react";
import type { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { type LayoutStorage } from "react-resizable-panels";
interface ISplitViewProps {
    sidebar: ReactNode;
    children: ReactNode;
    storageKey: string;
    sidebarPosition?: "start" | "end";
    sidebarOpen?: boolean;
    storage?: LayoutStorage;
    sidebarLabel: string;
    contentLabel: string;
    resizeLabel: string;
    defaultSidebarSize?: number;
    /** Panel padding; use none when children supply their own spacing. */
    sidebarPadding?: "none" | "panel";
    contentPadding?: "none" | "panel";
    /** Fill a bounded parent; mobile navigation scrolls within at most 35% of its height. */
    layout?: "content" | "fill";
    /** The sidebar's smallest width beside the content: pixels as a number, or a percentage such as "20%". */
    minSidebarSize?: number | string;
    /** The sidebar's largest width beside the content: pixels as a number, or a percentage such as "60%". */
    maxSidebarSize?: number | string;
    /** The media query above which the panes sit side by side. */
    wideQuery?: string;
    /**
     * Below `wideQuery`: "stack" places the panes one above the other; "takeover" shows an open sidebar in the content's
     * place, with the content hidden but still mounted, as a narrow window's inspector or review does; "strip" places an
     * open sidebar above the content as a strip whose height the divider resizes, so both stay in view and usable, as a
     * persistent tool panel under a player does. "sheet" opens the sidebar as a modal, full-height panel from its own
     * edge, titled `sidebarLabel` with a Close button, as a phone's navigation does; "drawer" opens it as a modal bottom
     * drawer at 85% of the viewport height, full height while `sidebarExpanded`, as a phone's comments do. Both close on
     * Escape, an outside press or a swipe toward their edge, report it through `onSidebarOpenChange`, and leave the
     * content in the document's flow so the page scrolls as one document.
     */
    narrowLayout?: "stack" | "takeover" | "strip" | "sheet" | "drawer";
    /**
     * Widens the sidebar to `maxSidebarSize`, or with the "strip" narrow layout raises the strip to `maxStripSize`;
     * turning it off restores the size it had before. With the "drawer" narrow layout it raises the drawer to the full
     * viewport height.
     */
    sidebarExpanded?: boolean;
    /** The largest height of the "strip" narrow layout's strip, as a percentage such as "70%" (the default). */
    maxStripSize?: string;
    /**
     * Height of the "drawer" narrow layout until `sidebarExpanded` raises it to full height: "tall" (the default) is 85%
     * of the viewport, as a phone's comments; "half" is 50%, so content the drawer refers to, such as a region on an
     * image, stays in view above it.
     */
    drawerHeight?: "tall" | "half";
    /**
     * With the "drawer" narrow layout, a CSS length from the viewport's top where the drawer's top edge sits instead of
     * `drawerHeight`, such as "3rem" to start it right under a phone's top bar, so no cut slice of the page shows above it.
     */
    drawerTopInset?: string;
    /** Called when a "sheet" or "drawer" narrow layout asks to open or close the sidebar, such as on Escape or a swipe. */
    onSidebarOpenChange?: (open: boolean) => void;
    /**
     * Custom leading header content for `narrowLayout="sheet"`, replacing the visible `DrawerTitle` so a navigation brand
     * row does not stack beneath the sheet's own header. `sidebarLabel` stays the sheet's accessible title.
     */
    sheetHeader?: ReactNode;
    /**
     * Where focus goes when a "sheet" or "drawer" narrow layout closes, as Base UI's `finalFocus`: by default the element
     * that had focus before it opened; return `false` from a function to leave focus where the consumer put it.
     */
    sidebarFinalFocus?: DialogPrimitive.Popup.Props["finalFocus"];
}
/**
 * Pairs a resizable sidebar with its content above `wideQuery` (1024px by default) and stacks them below it, or lets an
 * open sidebar take over the content's place. The sidebar and content render into slots that move between the
 * layouts, so their state survives resizing across the breakpoint and opening or closing the sidebar.
 */
export declare function SplitView({ sidebar, children, storageKey, sidebarPosition, sidebarOpen, storage, sidebarLabel, contentLabel, resizeLabel, defaultSidebarSize, sidebarPadding, contentPadding, layout: layoutMode, minSidebarSize, maxSidebarSize, wideQuery, narrowLayout, maxStripSize, sidebarExpanded, drawerHeight, drawerTopInset, onSidebarOpenChange, sheetHeader, sidebarFinalFocus, }: ISplitViewProps): ReactElement;
export {};
