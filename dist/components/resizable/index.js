import"../../chunk-r4m2rwnx.js";
import"../../chunk-sngtcwn2.js";
import {
  cn2
} from "../../chunk-0crpymmr.js";
import {
  Resizable2,
  ResizablePanel2,
  ResizableHandle2
} from "../../chunk-gmz2cx04.js";
import {
  Separator2
} from "../../chunk-3s49awc5.js";
import {
  useMediaQuery2
} from "../../chunk-6a7mjjx1.js";
import"../../chunk-311evavt.js";
import"../../chunk-rjjwytbx.js";
import"../../chunk-y27kesza.js";
import {
  useDirection2
} from "../../chunk-jpvw9xqy.js";
import {
  Button2
} from "../../chunk-9b8pb1x0.js";
import {
  Drawer2,
  DrawerClose2,
  DrawerContent2,
  DrawerTitle2
} from "../../chunk-n5ta595h.js";
import"../../chunk-7rgee5rs.js";
// src/components/resizable/SplitView.tsx
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore
} from "react";
import { createPortal } from "react-dom";
import { XIcon } from "lucide-react";
import { useDefaultLayout, usePanelRef } from "react-resizable-panels";
import { jsx, jsxs, Fragment } from "react/jsx-runtime";
var layoutStorage = {
  getItem(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw)
        return null;
      const value = JSON.parse(raw);
      if (typeof value === "number")
        return Number.isFinite(value) && value > 0 ? raw : null;
      if (typeof value !== "object" || value === null || Array.isArray(value))
        return null;
      return Object.values(value).every((size) => typeof size === "number" && Number.isFinite(size) && size >= 0 && size <= 100) ? raw : null;
    } catch {
      return null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  }
};
function getSidebarWidthKey(storageKey) {
  return `split-view:${storageKey}:sidebar-px`;
}
function readSidebarWidth(storage, storageKey) {
  try {
    const raw = storage.getItem(getSidebarWidthKey(storageKey));
    const value = raw === null ? null : JSON.parse(raw);
    return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
  } catch {
    return null;
  }
}
function writeSidebarWidth(storage, storageKey, width) {
  try {
    storage.setItem(getSidebarWidthKey(storageKey), JSON.stringify(width));
  } catch {}
}
function getSharedWidth(group) {
  const dividers = Array.from(group.querySelectorAll(":scope > [role='separator']"));
  return dividers.reduce((total, divider) => {
    const style = getComputedStyle(divider);
    return total - (divider.getBoundingClientRect().width + parseFloat(style.marginLeft) + parseFloat(style.marginRight));
  }, group.getBoundingClientRect().width);
}
function toShare(width, group) {
  const sharedWidth = group ? getSharedWidth(group) : 0;
  return sharedWidth > 0 ? `${width / sharedWidth * 100}%` : width;
}
function createSlot() {
  const slot = document.createElement("div");
  slot.className = "contents";
  return slot;
}
function createSlots() {
  return typeof document === "undefined" ? null : { sidebar: createSlot(), content: createSlot() };
}
function subscribeToHydration() {
  return () => {};
}
var snapshotBeforeMove = new WeakMap;
function takeSnapshot(slot) {
  const active = slot.ownerDocument.activeElement;
  return {
    focused: active instanceof HTMLElement && slot.contains(active) ? active : null,
    scrolled: Array.from(slot.querySelectorAll("*"), (element) => ({
      element,
      left: element.scrollLeft,
      top: element.scrollTop
    })).filter(({ left, top }) => left !== 0 || top !== 0)
  };
}
function restoreSnapshot(slot, { focused, scrolled }) {
  for (const { element, left, top } of scrolled)
    element.scrollTo({ left, top, behavior: "instant" });
  const active = slot.ownerDocument.activeElement;
  if (focused?.isConnected && slot.contains(focused) && (active === null || active === slot.ownerDocument.body))
    focused.focus({ preventScroll: true });
}
function SlotHost({ slot }) {
  const attach = useCallback((host) => {
    if (!host)
      return;
    host.append(slot);
    const snapshot = snapshotBeforeMove.get(slot);
    snapshotBeforeMove.delete(slot);
    if (snapshot) {
      const elements = snapshot.scrolled.map(({ element }) => element);
      if (snapshot.focused)
        elements.push(snapshot.focused);
      if (elements.every((element) => element.isConnected))
        restoreSnapshot(slot, snapshot);
      else
        queueMicrotask(() => restoreSnapshot(slot, snapshot));
    }
    return () => {
      snapshotBeforeMove.set(slot, takeSnapshot(slot));
    };
  }, [slot]);
  return /* @__PURE__ */ jsx("div", {
    className: "contents",
    ref: attach
  });
}
function SplitView({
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
  sidebarFinalFocus
}) {
  const isFill = layoutMode === "fill";
  const isWide = useMediaQuery2(wideQuery);
  const direction = useDirection2();
  const isTakeover = !isWide && narrowLayout === "takeover" && sidebarOpen;
  const isStrip = !isWide && narrowLayout === "strip" && sidebarOpen;
  const isOverlay = !isWide && (narrowLayout === "sheet" || narrowLayout === "drawer");
  const stripLayout = useDefaultLayout({ id: `${storageKey}:strip`, storage, onlySaveAfterUserInteractions: true });
  const sidebarRef = usePanelRef();
  const isHydrated = useSyncExternalStore(subscribeToHydration, () => true, () => false);
  const [slots] = useState(createSlots);
  const portalSlots = isHydrated ? slots : null;
  const [storedWidth] = useState(() => readSidebarWidth(storage, storageKey));
  const openSize = useRef(storedWidth ?? defaultSidebarSize);
  const groupRef = useRef(null);
  useEffect(() => {
    const panel = sidebarRef.current;
    if (!isWide || !panel)
      return;
    if (sidebarOpen) {
      panel.resize(toShare(openSize.current, groupRef.current));
      return;
    }
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled)
        panel.collapse();
    });
    return () => {
      cancelled = true;
    };
  }, [isWide, sidebarOpen, sidebarRef]);
  const unexpandedSize = useRef(null);
  const unexpandedStripSize = useRef(null);
  useEffect(() => {
    const panel = sidebarRef.current;
    if (!isWide && !isStrip || !sidebarOpen || !panel)
      return;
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
  const sidebarContent = /* @__PURE__ */ jsx("aside", {
    hidden: !sidebarOpen && !isOverlay,
    "aria-label": sidebarLabel,
    className: cn2("min-w-0 bg-card", isWide && "h-full", sidebarPadding === "panel" && "p-4", (isFill || isOverlay) && "min-h-0 overflow-y-auto", isOverlay && "flex-1", !isWide && isFill && !isTakeover && !isStrip && !isOverlay && "max-h-[35%] shrink-0", isStrip && "h-full", isTakeover && isFill && "flex-1"),
    children: sidebar
  });
  const content = /* @__PURE__ */ jsx("section", {
    "aria-label": contentLabel,
    hidden: isTakeover,
    className: cn2("min-w-0 bg-card", isWide && "h-full", contentPadding === "panel" && "p-4", isFill && (isOverlay ? "flex min-h-0 flex-1 flex-col" : "flex min-h-0 flex-1 flex-col overflow-hidden")),
    children
  });
  const sidebarSlot = portalSlots ? /* @__PURE__ */ jsx(SlotHost, {
    slot: portalSlots.sidebar
  }) : sidebarContent;
  const contentSlot = portalSlots ? /* @__PURE__ */ jsx(SlotHost, {
    slot: portalSlots.content
  }) : content;
  const sidebarPanel = /* @__PURE__ */ jsx(ResizablePanel2, {
    id: "sidebar",
    panelRef: sidebarRef,
    collapsible: !sidebarOpen,
    collapsedSize: 0,
    onResize: (size) => {
      if (sidebarOpen && size.inPixels > 0 && Math.abs(size.inPixels - openSize.current) >= 1)
        openSize.current = size.inPixels;
    },
    defaultSize: openSize.current,
    groupResizeBehavior: sidebarExpanded ? "preserve-relative-size" : "preserve-pixel-size",
    minSize: minSidebarSize,
    maxSize: maxSidebarSize,
    children: sidebarSlot
  });
  const contentPanel = /* @__PURE__ */ jsx(ResizablePanel2, {
    id: "content",
    minSize: "35%",
    children: contentSlot
  });
  const frame = isWide ? /* @__PURE__ */ jsxs(Resizable2, {
    orientation: "horizontal",
    elementRef: groupRef,
    onLayoutChanged: (layout, meta) => {
      const share = layout.sidebar;
      const group = groupRef.current;
      if (!meta.isUserInteraction || !sidebarOpen || share === undefined || share <= 0 || !group)
        return;
      openSize.current = getSharedWidth(group) * share / 100;
      writeSidebarWidth(storage, storageKey, openSize.current);
    },
    children: [
      sidebarPosition === "start" ? sidebarPanel : contentPanel,
      /* @__PURE__ */ jsx(ResizableHandle2, {
        withHandle: true,
        thickness: "strong",
        disabled: !sidebarOpen,
        "aria-label": resizeLabel,
        className: cn2(!sidebarOpen && "invisible mx-0 w-0 [clip-path:none]")
      }),
      sidebarPosition === "start" ? contentPanel : sidebarPanel
    ]
  }) : isStrip ? /* @__PURE__ */ jsxs(Resizable2, {
    orientation: "vertical",
    className: cn2(isFill && "h-full min-h-0"),
    defaultLayout: stripLayout.defaultLayout,
    onLayoutChanged: stripLayout.onLayoutChanged,
    children: [
      /* @__PURE__ */ jsx(ResizablePanel2, {
        id: "strip",
        panelRef: sidebarRef,
        defaultSize: "40%",
        minSize: "15%",
        maxSize: maxStripSize,
        children: sidebarSlot
      }),
      /* @__PURE__ */ jsx(ResizableHandle2, {
        withHandle: true,
        thickness: "strong",
        "aria-label": resizeLabel
      }),
      /* @__PURE__ */ jsx(ResizablePanel2, {
        id: "content",
        minSize: "25%",
        children: contentSlot
      })
    ]
  }) : isOverlay ? /* @__PURE__ */ jsxs(Fragment, {
    children: [
      /* @__PURE__ */ jsx("div", {
        className: cn2("flex min-w-0 flex-col bg-card", isFill && "h-full min-h-0 flex-1"),
        children: contentSlot
      }),
      /* @__PURE__ */ jsx(Drawer2, {
        open: sidebarOpen,
        onOpenChange: (open) => onSidebarOpenChange?.(open),
        showSwipeHandle: true,
        swipeDirection: narrowLayout === "drawer" ? "down" : sidebarPosition === "start" === (direction === "rtl") ? "right" : "left",
        children: /* @__PURE__ */ jsxs(DrawerContent2, {
          "aria-label": sidebarLabel,
          finalFocus: sidebarFinalFocus,
          className: cn2(narrowLayout === "sheet" && "data-[swipe-axis=x]:[--drawer-content-width:min(calc(100vw-2.5rem),24rem)]", narrowLayout === "drawer" && "data-[swipe-axis=y]:[--drawer-content-max-height:var(--visible-height,100dvh)] data-[swipe-axis=y]:rounded-t-none", narrowLayout === "drawer" && (sidebarExpanded ? "h-dvh" : drawerTopInset ? "h-[calc(100dvh-var(--split-view-drawer-top))]" : drawerHeight === "half" ? "h-[50dvh]" : "h-[85dvh]")),
          style: drawerTopInset ? { ["--split-view-drawer-top"]: drawerTopInset } : undefined,
          children: [
            narrowLayout === "sheet" && /* @__PURE__ */ jsxs("div", {
              className: "flex shrink-0 items-center justify-between gap-2 px-3 pt-3 pb-1",
              children: [
                sheetHeader ? /* @__PURE__ */ jsxs(Fragment, {
                  children: [
                    /* @__PURE__ */ jsx(DrawerTitle2, {
                      className: "sr-only",
                      children: sidebarLabel
                    }),
                    /* @__PURE__ */ jsx("div", {
                      className: "flex min-w-0 flex-1 items-center gap-2",
                      children: sheetHeader
                    })
                  ]
                }) : /* @__PURE__ */ jsx(DrawerTitle2, {
                  children: sidebarLabel
                }),
                /* @__PURE__ */ jsxs(DrawerClose2, {
                  render: /* @__PURE__ */ jsx(Button2, {
                    variant: "ghost",
                    size: "sm"
                  }),
                  children: [
                    /* @__PURE__ */ jsx(XIcon, {
                      "data-icon": "inline-start",
                      "aria-hidden": "true"
                    }),
                    "Close"
                  ]
                })
              ]
            }),
            sidebarSlot
          ]
        })
      })
    ]
  }) : /* @__PURE__ */ jsxs("div", {
    className: cn2("flex min-w-0 flex-col bg-card", isFill && "h-full min-h-0 overflow-hidden"),
    children: [
      sidebarPosition === "start" ? sidebarSlot : contentSlot,
      /* @__PURE__ */ jsx(Separator2, {
        thickness: "strong",
        hidden: !sidebarOpen || isTakeover
      }),
      sidebarPosition === "start" ? contentSlot : sidebarSlot
    ]
  });
  return /* @__PURE__ */ jsxs(Fragment, {
    children: [
      frame,
      portalSlots && createPortal(sidebarContent, portalSlots.sidebar),
      portalSlots && createPortal(content, portalSlots.content)
    ]
  });
}
export {
  Resizable2 as Resizable,
  ResizableHandle2 as ResizableHandle,
  ResizablePanel2 as ResizablePanel,
  Resizable2 as ResizablePanelGroup,
  SplitView
};
