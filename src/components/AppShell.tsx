import { AnalyticsLink } from "./analytics/AnalyticsLink.js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { ChevronRightIcon, EllipsisIcon, XIcon } from "lucide-react";
import type { IDensityProps } from "../density/types.js";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuBadge,
} from "./Sidebar.js";
import { Badge } from "./Badge.js";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "./Item.js";
import { ScrollArea } from "./ScrollArea.js";
import { Button } from "./Button.js";
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "./Sheet.js";
import { BAR_CLASS_NAME, hasBadge, TAB_CLASS_NAME, TabBadge, TabLink, type TabBarItem } from "./TabBar.js";
import { useKeyboardFit } from "../hooks/useKeyboardFit.js";
import { useScrollRestoration } from "../hooks/useScrollRestoration.js";
import { useScrollViewport } from "../hooks/useScrollViewport.js";
import { useSidebar } from "../hooks/useSidebar.js";
import { ScrollViewportContext } from "../scroll-area/ScrollViewportContext.js";
import { cn } from "../utils/cn.js";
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

function isGroup(entry: AppShellNavigationItem | AppShellNavigationGroup): entry is AppShellNavigationGroup {
  return "items" in entry;
}

// Lists the navigation as groups; a plain list is one group without a heading.
function groupsOf(navigation: AppShellNavigation): AppShellNavigationGroup[] {
  const groups: AppShellNavigationGroup[] = [];
  const loose: AppShellNavigationItem[] = [];
  for (const entry of navigation) {
    if (isGroup(entry)) groups.push(entry);
    else loose.push(entry);
  }
  return loose.length > 0 ? [{ id: "", label: "", items: loose }, ...groups] : groups;
}

// The link props a navigation item hands to `AnalyticsLink`.
function linkPropsOf(item: AppShellNavigationItem): {
  render?: ReactElement;
  href?: string;
  "aria-current"?: "page";
} {
  return {
    render: item.render,
    // Omit unset keys: a router link computes its own href and active state.
    ...(item.href === undefined ? {} : { href: item.href }),
    ...(item.active ? { "aria-current": "page" } : {}),
  };
}

// A modified click opens the destination in another tab or window and leaves this page, and any open sheet, in place.
function isPlainClick(event: MouseEvent): boolean {
  return !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

type PhoneTabsProps = {
  items: readonly AppShellNavigationItem[];
  tabs: readonly string[];
  moreLabel: string;
  moreContent: ReactNode;
};

// The tab bar of narrow screens: the chosen destinations, then More with every other destination in a sheet.
function PhoneTabs({ items, tabs, moreLabel, moreContent }: PhoneTabsProps): ReactElement {
  const [isMoreOpen, setMoreOpen] = useState(false);
  const { isMobile } = useSidebar();
  // Wide screens show every destination in the sidebar, so the sheet closes when the screen widens.
  if (isMoreOpen && !isMobile) {
    setMoreOpen(false);
  }
  const tabItems = tabs.flatMap((id) => items.filter((item) => item.id === id));
  const moreItems = items.filter((item) => !tabs.includes(item.id));
  const moreBadge = moreItems.reduce((sum, item) => sum + (hasBadge(item.badge) ? item.badge : 0), 0);
  const isMoreActive = isMoreOpen || moreItems.some((item) => item.active);
  return (
    <nav
      aria-label="Primary navigation"
      data-slot="app-shell-tabs"
      data-scroll="none"
      className={cn(BAR_CLASS_NAME, "md:hidden")}
    >
      {tabItems.map((item) => (
        <TabLink key={item.id} component="AppShell" item={item} />
      ))}
      <Sheet open={isMoreOpen} onOpenChange={setMoreOpen}>
        <SheetTrigger
          render={<button type="button" />}
          data-active={isMoreActive ? "" : undefined}
          className={TAB_CLASS_NAME}
        >
          <EllipsisIcon aria-hidden="true" />
          <span className="max-w-full truncate">{moreLabel}</span>
          {moreBadge > 0 && <TabBadge count={moreBadge} />}
        </SheetTrigger>
        {/* A phone-only surface: touch density gives its controls 44px targets. */}
        <SheetContent side="bottom" density="touch" showCloseButton={false} className="max-h-[85dvh] gap-0">
          <SheetHeader className="flex-row items-center justify-between gap-control-gap py-panel-sm">
            <SheetTitle>{moreLabel}</SheetTitle>
            <SheetClose render={<Button variant="outline" size="icon" hitArea="large" />}>
              <XIcon />
              <span className="sr-only">Close</span>
            </SheetClose>
          </SheetHeader>
          <ScrollArea className="min-h-0 flex-1">
            <div className="flex flex-col gap-panel px-panel pb-[max(var(--ag-panel-padding),env(safe-area-inset-bottom))]">
              <nav aria-label={moreLabel}>
                <ul className="flex flex-col">
                  {moreItems.map((item) => (
                    <li key={item.id}>
                      <Item
                        size="xs"
                        className="min-h-12"
                        render={
                          <AnalyticsLink
                            component="AppShell"
                            {...linkPropsOf(item)}
                            onClick={(event) => {
                              if (isPlainClick(event)) setMoreOpen(false);
                            }}
                          />
                        }
                      >
                        {item.icon !== undefined && <ItemMedia variant="icon">{item.icon}</ItemMedia>}
                        <ItemContent>
                          <ItemTitle>{item.label}</ItemTitle>
                          {item.description !== undefined && <ItemDescription>{item.description}</ItemDescription>}
                        </ItemContent>
                        <ItemActions>
                          {hasBadge(item.badge) && <Badge>{item.badge}</Badge>}
                          <ChevronRightIcon aria-hidden="true" className="size-4 text-muted-foreground" />
                        </ItemActions>
                      </Item>
                    </li>
                  ))}
                </ul>
              </nav>
              {moreContent}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </nav>
  );
}

/**
 * Plain text has no icon to shrink to. While the sidebar shows only icons, it turns invisible on one clipped line: screen
 * readers still read it, and the navigation below keeps its place.
 */
function hideTextWhenCollapsed(content: ReactNode): ReactNode {
  if (typeof content !== "string") return content;
  return (
    <span className="block min-w-0 group-data-[collapsible=icon]:truncate group-data-[collapsible=icon]:opacity-0">
      {content}
    </span>
  );
}

type SidebarNavigationProps = {
  groups: readonly AppShellNavigationGroup[];
};

// The sidebar's destinations. Narrow screens show the sidebar as a sheet over the page, which closes once a destination
// is chosen so the page it opened is in view.
function SidebarNavigation({ groups }: SidebarNavigationProps): ReactElement {
  const { setOpenMobile } = useSidebar();
  return (
    <nav aria-label="Primary navigation">
      {groups.map((group) => (
        <SidebarGroup key={group.id}>
          {group.label !== "" && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
          <SidebarMenu>
            {group.items.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  render={
                    <AnalyticsLink
                      component="AppShell"
                      {...linkPropsOf(item)}
                      onClick={(event) => {
                        if (isPlainClick(event)) setOpenMobile(false);
                      }}
                    />
                  }
                  isActive={item.active}
                  tooltip={item.label}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
                {hasBadge(item.badge) && (
                  <SidebarMenuBadge>
                    <Badge>{item.badge}</Badge>
                  </SidebarMenuBadge>
                )}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      ))}
    </nav>
  );
}

// The heights that fill the browser window. The keyboard covers part of such a shell; a shell of another height belongs to
// a page that scrolls, where the browser brings the focused field into view on its own.
const WINDOW_HEIGHTS: ReadonlySet<CSSProperties["height"]> = new Set(["100dvh", "100svh", "100lvh", "100vh"]);

// The docked bar's height, published on the scroll viewport for the columns beside it.
const DOCK_HEIGHT = "--app-shell-dock-height";

interface IHeaderSlot {
  node: HTMLElement | null;
  /** Takes the top bar for a page until the returned function runs. */
  claim: () => () => void;
}
const HeaderSlotContext = createContext<IHeaderSlot | null>(null);

type AppShellHeaderProps = Pick<AppShellProps, "children">;

/**
 * Puts a page's own title and actions in the shell's top bar, in place of the shell's `header`, while it is rendered.
 * On a phone this saves the page a second row under the bar. The first child sits at the start of the bar and the last
 * one at its end.
 */
function AppShellHeader({ children }: AppShellHeaderProps): ReactElement | null {
  const slot = useContext(HeaderSlotContext);
  const claim = slot?.claim;
  useLayoutEffect(() => claim?.(), [claim]);
  return slot?.node ? <>{createPortal(children, slot.node)}</> : null;
}

type AppShellDockProps = Omit<ComponentProps<"section">, "className" | "style">;

/**
 * A bar the page docks on the bottom edge of the scrolling content area, such as a media player: it rests there when the
 * page is shorter than the area and stays there while a longer page scrolls under it. Render it last in the page; every
 * flex column between it and the shell must grow (`Stack grow`) so a short page can push it down. The scrolling area
 * keeps the dock's height clear when it scrolls something into view, and a control the keyboard focuses under the dock
 * scrolls out from behind it.
 */
function AppShellDock({ children, ref, ...props }: AppShellDockProps): ReactElement {
  const viewport = useScrollViewport();
  const dockRef = useRef<HTMLElement>(null);
  const mergedRef = useMergedRefs(ref, dockRef);
  useEffect(() => {
    const dock = dockRef.current;
    if (dock === null || viewport === null) return undefined;
    const reserve = (): void => {
      const height = `${dock.offsetHeight}px`;
      viewport.style.scrollPaddingBottom = height;
      viewport.style.setProperty(DOCK_HEIGHT, height);
    };
    const resize = new ResizeObserver(reserve);
    resize.observe(dock);
    reserve();
    return () => {
      resize.disconnect();
      viewport.style.removeProperty("scroll-padding-bottom");
      viewport.style.removeProperty(DOCK_HEIGHT);
    };
  }, [viewport]);
  return (
    <section
      ref={mergedRef}
      data-slot="app-shell-dock"
      data-scroll="none"
      className="sticky bottom-0 z-20 mt-auto shrink-0 border-t border-border bg-background py-2"
      {...props}
    >
      {children}
    </section>
  );
}

type AppShellStickyColumnProps = Omit<ComponentProps<"div">, "className" | "style">;

/**
 * A column that stays in view while the page beside it scrolls, such as a list next to an open item in a `Grid` with
 * `align="start"`. Taller than the scrolling content area above an `AppShellDock`, it scrolls on its own.
 */
function AppShellStickyColumn({ children, ref, ...props }: AppShellStickyColumnProps): ReactElement {
  const viewport = useScrollViewport();
  const [column, setColumn] = useState<HTMLDivElement | null>(null);
  const mergedRef = useMergedRefs(ref, setColumn);
  useEffect(() => {
    if (column === null || viewport === null) return undefined;
    const fit = (): void => {
      column.style.maxHeight = `calc(${viewport.clientHeight}px - var(${DOCK_HEIGHT}, 0px))`;
    };
    const resize = new ResizeObserver(fit);
    resize.observe(viewport);
    fit();
    return () => resize.disconnect();
  }, [column, viewport]);
  return (
    <div
      ref={mergedRef}
      data-slot="app-shell-sticky-column"
      className="sticky top-0 min-w-0 overflow-y-auto overscroll-contain"
      {...props}
    >
      <ScrollViewportContext value={column}>{children}</ScrollViewportContext>
    </div>
  );
}

function AppShell({
  navigation,
  brand,
  children,
  header,
  sidebarFooter,
  footer,
  height = "100dvh",
  defaultSidebarOpen = true,
  label = "Application",
  content = "scroll",
  topBar = true,
  tabs,
  moreLabel = "More",
  moreContent,
  restoreScroll = true,
  density,
}: AppShellProps): ReactElement {
  const groups = groupsOf(navigation);
  const hasTabs = tabs !== undefined;
  const shellRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [headerNode, setHeaderNode] = useState<HTMLElement | null>(null);
  const [headerClaims, setHeaderClaims] = useState(0);
  const claimHeader = useCallback(() => {
    setHeaderClaims((count) => count + 1);
    return () => setHeaderClaims((count) => count - 1);
  }, []);
  const headerSlot = useMemo(() => ({ node: headerNode, claim: claimHeader }), [headerNode, claimHeader]);
  const hasPageHeader = headerClaims > 0;
  useKeyboardFit(shellRef, WINDOW_HEIGHTS.has(height));
  useScrollRestoration(scrollAreaRef, content === "scroll" && restoreScroll);
  return (
    <SidebarProvider
      ref={shellRef}
      density={density}
      defaultOpen={defaultSidebarOpen}
      className="relative min-h-0"
      style={{ height }}
      data-scroll="none"
    >
      <Sidebar collapsible="icon" position="container">
        <SidebarHeader>{hideTextWhenCollapsed(brand)}</SidebarHeader>
        <SidebarContent>
          <SidebarNavigation groups={groups} />
        </SidebarContent>
        {topBar ? (
          sidebarFooter && <SidebarFooter>{hideTextWhenCollapsed(sidebarFooter)}</SidebarFooter>
        ) : (
          <SidebarFooter>
            {/* A row on wide screens; stacked with the toggle last when the sidebar collapses to icons. */}
            <div
              data-slot="app-shell-sidebar-footer"
              className="flex min-w-0 items-center gap-control-gap group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:items-stretch"
            >
              {sidebarFooter && <div className="flex min-w-0 items-center">{hideTextWhenCollapsed(sidebarFooter)}</div>}
              <SidebarTrigger size="icon" className="ms-auto group-data-[collapsible=icon]:ms-0 max-md:hidden" />
            </div>
          </SidebarFooter>
        )}
      </Sidebar>
      <HeaderSlotContext value={headerSlot}>
        <SidebarInset aria-label={label} className="min-h-0 min-w-0" data-scroll="none">
          <header
            data-scroll="none"
            className={cn(
              "flex shrink-0 items-center gap-control-gap border-b border-border p-panel max-md:py-1.5",
              !topBar && "md:hidden",
              hasTabs && header === undefined && !hasPageHeader && "max-md:hidden",
            )}
          >
            <SidebarTrigger size="icon" className={cn(hasTabs && "max-md:hidden")} />
            {!hasPageHeader && header}
            <div
              ref={setHeaderNode}
              data-slot="app-shell-page-header"
              className={cn(
                "flex min-w-0 flex-1 items-center justify-between gap-control-gap",
                !hasPageHeader && "hidden",
              )}
            />
          </header>
          {content === "fill" ? (
            <div data-slot="app-shell-content" data-scroll="none" className="flex min-h-0 min-w-0 flex-1 flex-col">
              {children}
            </div>
          ) : (
            <ScrollArea
              ref={scrollAreaRef}
              className="min-h-0 flex-1 [&>[data-slot=scroll-area-viewport]]:ring-inset [&>[data-slot=scroll-area-scrollbar]]:me-0.5 [&>[data-slot=scroll-area-scrollbar]]:py-0.5"
            >
              {/* At least as tall as the area, so a short page can push a dock to its bottom edge; under a dock the column
                drops its bottom padding, which would otherwise show as a band below the dock at the end of the page. */}
              <div className="flex min-h-full min-w-0 flex-col gap-panel p-panel has-[[data-slot=app-shell-dock]]:pb-0">
                {children}
              </div>
            </ScrollArea>
          )}
          {footer && (
            <footer className="shrink-0 border-t border-border p-panel" data-scroll="none">
              {footer}
            </footer>
          )}
          {hasTabs && (
            <PhoneTabs
              items={groups.flatMap((group) => group.items)}
              tabs={tabs}
              moreLabel={moreLabel}
              moreContent={moreContent}
            />
          )}
        </SidebarInset>
      </HeaderSlotContext>
    </SidebarProvider>
  );
}
export { AppShell, AppShellDock, AppShellHeader, AppShellStickyColumn };
export type {
  AppShellContent,
  AppShellDockProps,
  AppShellHeaderProps,
  AppShellNavigation,
  AppShellNavigationGroup,
  AppShellNavigationItem,
  AppShellProps,
  AppShellStickyColumnProps,
};
