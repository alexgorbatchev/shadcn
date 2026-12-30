import { type ComponentProps, type CSSProperties, type ReactElement, type ReactNode } from "react";
import type { IDensityProps } from "../density/types.js";
import { type TabBarItem } from "./TabBar.js";
type AppShellNavigationItem = TabBarItem & {
    /** A second line for the destination in the phone's More sheet, such as what it holds. */
    description?: string;
};
/** Destinations shown together in the sidebar under a heading. */
type AppShellNavigationGroup = {
    id: string;
    label: string;
    items: readonly AppShellNavigationItem[];
};
/** One list of destinations, or groups of them. */
type AppShellNavigation = readonly AppShellNavigationItem[] | readonly AppShellNavigationGroup[];
/**
 * - `scroll`: children scroll in a padded column.
 * - `fill`: children fill the remaining area without padding or scrolling and own their overflow.
 */
type AppShellContent = "scroll" | "fill";
type AppShellProps = IDensityProps & {
    navigation: AppShellNavigation;
    brand: ReactNode;
    children: ReactNode;
    header?: ReactNode;
    sidebarFooter?: ReactNode;
    footer?: ReactNode;
    /**
     * The shell's height, by default the whole window (`100dvh`). A shell as tall as the window shrinks to the space above
     * the on-screen keyboard while it is open.
     */
    height?: CSSProperties["height"];
    defaultSidebarOpen?: boolean;
    label?: string;
    content?: AppShellContent;
    /**
     * Show the top bar with the sidebar toggle and `header` on every screen size (the default). With `false`, wide
     * screens drop the top bar and show the sidebar toggle at the end of the sidebar footer, after `sidebarFooter`;
     * narrow screens keep the top bar, because its toggle is the only way to open the navigation sheet there, unless
     * `tabs` replaces the sheet.
     */
    topBar?: boolean;
    /**
     * The ids of the destinations that narrow screens show as a tab bar at the bottom, in this order. Every other
     * destination moves under a last tab, `moreLabel`, which opens a sheet listing them with their descriptions, then
     * `moreContent`; it carries the sum of their badges. Narrow screens then have no sidebar toggle, and show the top bar
     * only for a `header`.
     */
    tabs?: readonly string[];
    /** The last tab's name and the title of its sheet. */
    moreLabel?: string;
    /** Shown at the end of the More sheet, after its destinations, such as appearance settings. */
    moreContent?: ReactNode;
    /**
     * Preserve and restore scroll position inside the shell's scroll viewport across browser Back/Forward navigations,
     * and reset to the top on forward navigations. Defaults to `true` when `content` is `"scroll"`.
     */
    restoreScroll?: boolean;
};
/**
 * Puts a page's own title and actions in the shell's top bar, in place of the shell's `header`, while it is rendered.
 * On a phone this saves the page a second row under the bar. The first child sits at the start of the bar and the last
 * one at its end.
 */
declare function AppShellHeader({ children }: Pick<AppShellProps, "children">): ReactElement | null;
type AppShellDockProps = Omit<ComponentProps<"section">, "className" | "style">;
/**
 * A bar the page docks on the bottom edge of the scrolling content area, such as a media player: it rests there when the
 * page is shorter than the area and stays there while a longer page scrolls under it. Render it last in the page; every
 * flex column between it and the shell must grow (`Stack grow`) so a short page can push it down. The scrolling area
 * keeps the dock's height clear when it scrolls something into view, and a control the keyboard focuses under the dock
 * scrolls out from behind it.
 */
declare function AppShellDock({ children, ref, ...props }: AppShellDockProps): ReactElement;
type AppShellStickyColumnProps = Omit<ComponentProps<"div">, "className" | "style">;
/**
 * A column that stays in view while the page beside it scrolls, such as a list next to an open item in a `Grid` with
 * `align="start"`. Taller than the scrolling content area above an `AppShellDock`, it scrolls on its own.
 */
declare function AppShellStickyColumn({ children, ref, ...props }: AppShellStickyColumnProps): ReactElement;
declare function AppShell({ navigation, brand, children, header, sidebarFooter, footer, height, defaultSidebarOpen, label, content, topBar, tabs, moreLabel, moreContent, restoreScroll, density, }: AppShellProps): ReactElement;
export { AppShell, AppShellDock, AppShellHeader, AppShellStickyColumn };
export type { AppShellContent, AppShellDockProps, AppShellNavigation, AppShellNavigationGroup, AppShellNavigationItem, AppShellProps, AppShellStickyColumnProps, };
