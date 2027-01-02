import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import type { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { XIcon } from "lucide-react";
import { cn } from "../../utils/cn.js";
import { useDefaultLayout, usePanelRef, type LayoutStorage } from "react-resizable-panels";
import { Resizable, ResizablePanel, ResizableHandle } from "./Resizable.js";
import { Separator } from "../Separator.js";
import { useMediaQuery } from "../../hooks/useMediaQuery.js";
import { Button } from "../Button.js";
import { useDirection } from "../DirectionProvider.js";
import { Drawer, DrawerClose, DrawerContent, DrawerTitle } from "../Drawer.js";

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

interface ISplitViewSlots {
  sidebar: HTMLDivElement;
  content: HTMLDivElement;
}

interface ISlotHostProps {
  slot: HTMLDivElement;
}

const layoutStorage: LayoutStorage = {
  getItem(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const value: unknown = JSON.parse(raw);
      // A sidebar width in pixels, or a layout of percentages.
      if (typeof value === "number") return Number.isFinite(value) && value > 0 ? raw : null;
      if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
      return Object.values(value).every(
        (size) => typeof size === "number" && Number.isFinite(size) && size >= 0 && size <= 100,
      )
        ? raw
        : null;
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* Resizing remains available without browser storage. */
    }
  },
};

/** The sidebar's width beside the content is kept in pixels, so a width chosen in one window size keeps in another. */
function getSidebarWidthKey(storageKey: string): string {
  return `split-view:${storageKey}:sidebar-px`;
}

function readSidebarWidth(storage: LayoutStorage, storageKey: string): number | null {
  try {
    const raw = storage.getItem(getSidebarWidthKey(storageKey));
    const value: unknown = raw === null ? null : JSON.parse(raw);
    return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}

function writeSidebarWidth(storage: LayoutStorage, storageKey: string, width: number): void {
  try {
    storage.setItem(getSidebarWidthKey(storageKey), JSON.stringify(width));
  } catch {
    /* Resizing remains available without browser storage. */
  }
}

/** The width a group's layout shares divide: its own width without its dividers. */
function getSharedWidth(group: HTMLElement): number {
  const dividers = Array.from(group.querySelectorAll(":scope > [role='separator']"));
  return dividers.reduce((total, divider) => {
    const style = getComputedStyle(divider);
    return (
      total - (divider.getBoundingClientRect().width + parseFloat(style.marginLeft) + parseFloat(style.marginRight))
    );
  }, group.getBoundingClientRect().width);
}

/**
 * A pixel width as the share of the group it was measured from. The panel library turns pixels into a share through
 * panel widths rounded to whole pixels, so a width given to it in pixels comes back slightly off.
 */
function toShare(width: number, group: HTMLElement | null): number | string {
  const sharedWidth = group ? getSharedWidth(group) : 0;
  return sharedWidth > 0 ? `${(width / sharedWidth) * 100}%` : width;
}

function createSlot(): HTMLDivElement {
  const slot = document.createElement("div");
  slot.className = "contents";
  return slot;
}

function createSlots(): ISplitViewSlots | null {
  return typeof document === "undefined" ? null : { sidebar: createSlot(), content: createSlot() };
}

function subscribeToHydration(): () => void {
  return () => {};
}

interface ISlotSnapshot {
  focused: HTMLElement | null;
  scrolled: { element: Element; left: number; top: number }[];
}

/** What a slot's panel loses when its old host detaches, until the next host attaches the slot. */
const snapshotBeforeMove = new WeakMap<HTMLDivElement, ISlotSnapshot>();

function takeSnapshot(slot: HTMLDivElement): ISlotSnapshot {
  const active = slot.ownerDocument.activeElement;
  return {
    focused: active instanceof HTMLElement && slot.contains(active) ? active : null,
    scrolled: Array.from(slot.querySelectorAll("*"), (element) => ({
      element,
      left: element.scrollLeft,
      top: element.scrollTop,
    })).filter(({ left, top }) => left !== 0 || top !== 0),
  };
}

function restoreSnapshot(slot: HTMLDivElement, { focused, scrolled }: ISlotSnapshot): void {
  for (const { element, left, top } of scrolled) element.scrollTo({ left, top, behavior: "instant" });
  const active = slot.ownerDocument.activeElement;
  if (focused?.isConnected && slot.contains(focused) && (active === null || active === slot.ownerDocument.body))
    focused.focus({ preventScroll: true });
}

/**
 * Moves a panel's slot into the current layout without remounting the panel. React removes the old layout, and the
 * slot with it, before the new host attaches, which takes focus from anything inside the slot and scrolls it back to
 * its start. The new host returns the scroll positions, and the focus unless something else took it meanwhile.
 */
function SlotHost({ slot }: ISlotHostProps): ReactElement {
  const attach = useCallback(
    (host: HTMLDivElement | null) => {
      if (!host) return;
      host.append(slot);
      const snapshot = snapshotBeforeMove.get(slot);
      snapshotBeforeMove.delete(slot);
      if (snapshot) {
        const elements = snapshot.scrolled.map(({ element }) => element);
        if (snapshot.focused) elements.push(snapshot.focused);
        // A split nested in this slot can attach in the same commit while this slot's host is still detached; the
        // panel's state returns once the commit has connected it.
        if (elements.every((element) => element.isConnected)) restoreSnapshot(slot, snapshot);
        else queueMicrotask(() => restoreSnapshot(slot, snapshot));
      }
      return () => {
        snapshotBeforeMove.set(slot, takeSnapshot(slot));
      };
    },
    [slot],
  );
  return <div className="contents" ref={attach} />;
}

/**
 * Pairs a resizable sidebar with its content above `wideQuery` (1024px by default) and stacks them below it, or lets an
 * open sidebar take over the content's place. The sidebar and content render into slots that move between the
 * layouts, so their state survives resizing across the breakpoint and opening or closing the sidebar.
 */
export function SplitView({
  sidebar,
  children,
  storageKey,
  sidebarPosition = "start",
  sidebarOpen = true,
  storage = layoutStorage,
  sidebarLabel,
  contentLabel,
  resizeLabel,
  defaultSidebarSize = 325,
  sidebarPadding = "panel",
  contentPadding = "panel",
  layout: layoutMode = "content",
  minSidebarSize = 200,
  maxSidebarSize = "50%",
  wideQuery = "(min-width: 1024px)",
  narrowLayout = "stack",
  maxStripSize = "70%",
  sidebarExpanded = false,
  drawerHeight = "tall",
  drawerTopInset,
  onSidebarOpenChange,
  sheetHeader,
  sidebarFinalFocus,
}: ISplitViewProps): ReactElement {
  const isFill = layoutMode === "fill";
  const isWide = useMediaQuery(wideQuery);
  const direction = useDirection();
  const isTakeover = !isWide && narrowLayout === "takeover" && sidebarOpen;
  const isStrip = !isWide && narrowLayout === "strip" && sidebarOpen;
  const isOverlay = !isWide && (narrowLayout === "sheet" || narrowLayout === "drawer");
  // The strip's height is remembered apart from the side-by-side width.
  const stripLayout = useDefaultLayout({ id: `${storageKey}:strip`, storage, onlySaveAfterUserInteractions: true });
  const sidebarRef = usePanelRef();
  // Server rendering and hydration render the panels in place; the browser then moves them into stable slots.
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false,
  );
  const [slots] = useState(createSlots);
  const portalSlots = isHydrated ? slots : null;
  // The width an open sidebar returns to, in pixels: the width it last had while open, else the saved width, else the
  // default. Only an open sidebar records its width, so one closed from the start keeps the default, and expanding a
  // panel that collapsed while its group was still narrow restores this width rather than a clamped one.
  const [storedWidth] = useState(() => readSidebarWidth(storage, storageKey));
  const openSize = useRef(storedWidth ?? defaultSidebarSize);
  const groupRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = sidebarRef.current;
    if (!isWide || !panel) return;
    if (sidebarOpen) {
      panel.resize(toShare(openSize.current, groupRef.current));
      return;
    }
    // The group registers the new collapsible constraint in a follow-up render.
    // Wait for that commit before asking it to close the dock.
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) panel.collapse();
    });
    return () => {
      cancelled = true;
    };
  }, [isWide, sidebarOpen, sidebarRef]);
  // The width beside the content, or the strip's height, before Expand, which turning it off restores.
  const unexpandedSize = useRef<number | null>(null);
  const unexpandedStripSize = useRef<string | null>(null);
  useEffect(() => {
    const panel = sidebarRef.current;
    if ((!isWide && !isStrip) || !sidebarOpen || !panel) return;
    if (isStrip) {
      if (sidebarExpanded) {
        unexpandedStripSize.current ??= `${panel.getSize().asPercentage}%`;
        panel.resize(maxStripSize);
      } else if (unexpandedStripSize.current !== null) {
        panel.resize(unexpandedStripSize.current);
        unexpandedStripSize.current = null;
      }
      return;
    }
    if (sidebarExpanded) {
      unexpandedSize.current ??= panel.getSize().inPixels;
      panel.resize(maxSidebarSize);
    } else if (unexpandedSize.current !== null) {
      panel.resize(unexpandedSize.current);
      unexpandedSize.current = null;
    }
  }, [isWide, isStrip, sidebarOpen, sidebarExpanded, maxSidebarSize, maxStripSize, sidebarRef]);
  const sidebarContent = (
    <aside
      // An overlay keeps its sidebar visible while it animates closed.
      hidden={!sidebarOpen && !isOverlay}
      aria-label={sidebarLabel}
      className={cn(
        "min-w-0 bg-card",
        isWide && "h-full",
        sidebarPadding === "panel" && "p-4",
        (isFill || isOverlay) && "min-h-0 overflow-y-auto",
        isOverlay && "flex-1",
        !isWide && isFill && !isTakeover && !isStrip && !isOverlay && "max-h-[35%] shrink-0",
        isStrip && "h-full",
        isTakeover && isFill && "flex-1",
      )}
    >
      {sidebar}
    </aside>
  );
  const content = (
    <section
      aria-label={contentLabel}
      hidden={isTakeover}
      className={cn(
        "min-w-0 bg-card",
        isWide && "h-full",
        contentPadding === "panel" && "p-4",
        // An overlay leaves the content in the document's flow, so the page scrolls as one document.
        isFill && (isOverlay ? "flex min-h-0 flex-1 flex-col" : "flex min-h-0 flex-1 flex-col overflow-hidden"),
      )}
    >
      {children}
    </section>
  );
  const sidebarSlot = portalSlots ? <SlotHost slot={portalSlots.sidebar} /> : sidebarContent;
  const contentSlot = portalSlots ? <SlotHost slot={portalSlots.content} /> : content;
  const sidebarPanel = (
    <ResizablePanel
      id="sidebar"
      panelRef={sidebarRef}
      // Only the controlled close action can collapse the panel. Resizing stops at its minimum.
      collapsible={!sidebarOpen}
      collapsedSize={0}
      onResize={(size) => {
        // The panel reports whole pixels, which must not replace the exact width they were rounded from.
        if (sidebarOpen && size.inPixels > 0 && Math.abs(size.inPixels - openSize.current) >= 1)
          openSize.current = size.inPixels;
      }}
      defaultSize={openSize.current}
      // Its width stays in pixels while the window resizes and the content takes the difference, except that an expanded
      // sidebar keeps its share, so it stays at its maximum.
      groupResizeBehavior={sidebarExpanded ? "preserve-relative-size" : "preserve-pixel-size"}
      minSize={minSidebarSize}
      maxSize={maxSidebarSize}
    >
      {sidebarSlot}
    </ResizablePanel>
  );
  const contentPanel = (
    <ResizablePanel id="content" minSize="35%">
      {contentSlot}
    </ResizablePanel>
  );
  const frame = isWide ? (
    <Resizable
      orientation="horizontal"
      elementRef={groupRef}
      onLayoutChanged={(layout, meta) => {
        const share = layout.sidebar;
        const group = groupRef.current;
        if (!meta.isUserInteraction || !sidebarOpen || share === undefined || share <= 0 || !group) return;
        // The panel reports its new width only after this change, so the width comes from the group's layout.
        openSize.current = (getSharedWidth(group) * share) / 100;
        writeSidebarWidth(storage, storageKey, openSize.current);
      }}
    >
      {sidebarPosition === "start" ? sidebarPanel : contentPanel}
      {/* A closed sidebar leaves no divider behind; the handle stays laid out, which the panel group's map requires. */}
      <ResizableHandle
        withHandle
        thickness="strong"
        disabled={!sidebarOpen}
        aria-label={resizeLabel}
        className={cn(!sidebarOpen && "invisible mx-0 w-0 [clip-path:none]")}
      />
      {sidebarPosition === "start" ? contentPanel : sidebarPanel}
    </Resizable>
  ) : isStrip ? (
    <Resizable
      orientation="vertical"
      className={cn(isFill && "h-full min-h-0")}
      defaultLayout={stripLayout.defaultLayout}
      onLayoutChanged={stripLayout.onLayoutChanged}
    >
      <ResizablePanel id="strip" panelRef={sidebarRef} defaultSize="40%" minSize="15%" maxSize={maxStripSize}>
        {sidebarSlot}
      </ResizablePanel>
      <ResizableHandle withHandle thickness="strong" aria-label={resizeLabel} />
      <ResizablePanel id="content" minSize="25%">
        {contentSlot}
      </ResizablePanel>
    </Resizable>
  ) : isOverlay ? (
    <>
      <div className={cn("flex min-w-0 flex-col bg-card", isFill && "h-full min-h-0 flex-1")}>{contentSlot}</div>
      <Drawer
        open={sidebarOpen}
        onOpenChange={(open) => onSidebarOpenChange?.(open)}
        // The handle is what a mouse drags; a touch swipe also starts anywhere in the panel.
        showSwipeHandle
        swipeDirection={
          narrowLayout === "drawer"
            ? "down"
            : (sidebarPosition === "start") === (direction === "rtl")
              ? "right"
              : "left"
        }
      >
        <DrawerContent
          aria-label={sidebarLabel}
          finalFocus={sidebarFinalFocus}
          className={cn(
            narrowLayout === "sheet" && "data-[swipe-axis=x]:[--drawer-content-width:min(calc(100vw-2.5rem),24rem)]",
            narrowLayout === "drawer" &&
              "data-[swipe-axis=y]:[--drawer-content-max-height:var(--visible-height,100dvh)] data-[swipe-axis=y]:rounded-t-none",
            narrowLayout === "drawer" &&
              (sidebarExpanded
                ? "h-dvh"
                : drawerTopInset
                  ? "h-[calc(100dvh-var(--split-view-drawer-top))]"
                  : drawerHeight === "half"
                    ? "h-[50dvh]"
                    : "h-[85dvh]"),
          )}
          style={drawerTopInset ? { ["--split-view-drawer-top" as string]: drawerTopInset } : undefined}
        >
          {narrowLayout === "sheet" && (
            <div className="flex shrink-0 items-center justify-between gap-2 px-3 pt-3 pb-1">
              {sheetHeader ? (
                <>
                  <DrawerTitle className="sr-only">{sidebarLabel}</DrawerTitle>
                  <div className="flex min-w-0 flex-1 items-center gap-2">{sheetHeader}</div>
                </>
              ) : (
                <DrawerTitle>{sidebarLabel}</DrawerTitle>
              )}
              <DrawerClose render={<Button variant="ghost" size="sm" />}>
                <XIcon data-icon="inline-start" aria-hidden="true" />
                Close
              </DrawerClose>
            </div>
          )}
          {sidebarSlot}
        </DrawerContent>
      </Drawer>
    </>
  ) : (
    <div className={cn("flex min-w-0 flex-col bg-card", isFill && "h-full min-h-0 overflow-hidden")}>
      {sidebarPosition === "start" ? sidebarSlot : contentSlot}
      <Separator thickness="strong" hidden={!sidebarOpen || isTakeover} />
      {sidebarPosition === "start" ? contentSlot : sidebarSlot}
    </div>
  );
  // The frame precedes the portals so the slots join the document before the panels' layout effects run.
  return (
    <>
      {frame}
      {portalSlots && createPortal(sidebarContent, portalSlots.sidebar)}
      {portalSlots && createPortal(content, portalSlots.content)}
    </>
  );
}
