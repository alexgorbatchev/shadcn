import { useEffect, type RefObject } from "react";

type NavigationKind = "push" | "replace" | "pop";
type NavigationListener = (kind: NavigationKind) => void;

const MAX_STORED_ENTRIES = 200;
const RESTORE_TIMEOUT_MS = 2_000;
const USER_CANCEL_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;

const scrollPositions = new Map<string, number>();
const listeners = new Set<NavigationListener>();

let originalPushState: History["pushState"] | null = null;
let originalReplaceState: History["replaceState"] | null = null;

function notify(kind: NavigationKind): void {
  for (const listener of listeners) {
    listener(kind);
  }
}

function handleWindowPopState(): void {
  notify("pop");
}

function subscribeHistory(listener: NavigationListener): () => void {
  if (listeners.size === 0) {
    originalPushState = window.history.pushState;
    originalReplaceState = window.history.replaceState;
    window.history.pushState = function patchedPushState(...args) {
      originalPushState?.apply(this, args);
      notify("push");
    };
    window.history.replaceState = function patchedReplaceState(...args) {
      originalReplaceState?.apply(this, args);
      notify("replace");
    };
    window.addEventListener("popstate", handleWindowPopState);
  }
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      if (originalPushState !== null) {
        window.history.pushState = originalPushState;
        originalPushState = null;
      }
      if (originalReplaceState !== null) {
        window.history.replaceState = originalReplaceState;
        originalReplaceState = null;
      }
      window.removeEventListener("popstate", handleWindowPopState);
    }
  };
}

function locationKey(): string {
  return `${window.location.pathname}${window.location.search}`;
}

function savePosition(key: string, scrollTop: number): void {
  scrollPositions.delete(key);
  scrollPositions.set(key, Math.max(0, Math.round(scrollTop)));
  if (scrollPositions.size > MAX_STORED_ENTRIES) {
    const oldest = scrollPositions.keys().next().value;
    if (oldest !== undefined) {
      scrollPositions.delete(oldest);
    }
  }
}

function resolveViewport(root: HTMLElement | null): HTMLElement | null {
  if (root === null) {
    return null;
  }
  return root.querySelector<HTMLElement>('[data-slot="scroll-area-viewport"]') ?? root;
}

/**
 * Preserves and restores scroll position inside a custom scroll container across browser Back/Forward navigations
 * (including when route content loads asynchronously), and resets scroll to the top on new forward navigations.
 */
export function useScrollRestoration(containerRef: RefObject<HTMLElement | null>, enabled = true): void {
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const viewport = resolveViewport(containerRef.current);
    if (viewport === null) {
      return;
    }

    let activeKey = locationKey();
    let isRestoring = false;
    let rafId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    let observer: ResizeObserver | null = null;

    const cleanupRestore = (): void => {
      isRestoring = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
      }
      if (observer !== null) {
        observer.disconnect();
        observer = null;
      }
      for (const eventName of USER_CANCEL_EVENTS) {
        viewport.removeEventListener(eventName, cleanupRestore);
      }
    };

    const handleScroll = (): void => {
      if (!isRestoring) {
        savePosition(activeKey, viewport.scrollTop);
      }
    };

    const startRestore = (target: number): void => {
      cleanupRestore();
      isRestoring = true;

      for (const eventName of USER_CANCEL_EVENTS) {
        viewport.addEventListener(eventName, cleanupRestore, { passive: true, once: true });
      }

      const applyTarget = (): boolean => {
        viewport.scrollTop = target;
        const reached = Math.abs(viewport.scrollTop - target) <= 2;
        if (reached) {
          cleanupRestore();
        }
        return reached;
      };

      // Defer the first apply until the next frame so the router has committed the target route before measuring.
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        if (applyTarget()) {
          return;
        }
        observer = new ResizeObserver(() => {
          applyTarget();
        });
        if (viewport.firstElementChild !== null) {
          observer.observe(viewport.firstElementChild);
        }
        observer.observe(viewport);
        timerId = setTimeout(cleanupRestore, RESTORE_TIMEOUT_MS);
      });
    };

    const handleNavigation = (kind: NavigationKind): void => {
      const nextKey = locationKey();
      if (nextKey === activeKey) {
        return;
      }

      if (kind === "push") {
        if (!isRestoring) {
          savePosition(activeKey, viewport.scrollTop);
        }
        cleanupRestore();
        activeKey = nextKey;
        if (window.location.hash === "") {
          viewport.scrollTop = 0;
        }
        return;
      }

      if (kind === "replace") {
        cleanupRestore();
        activeKey = nextKey;
        return;
      }

      activeKey = nextKey;
      const target = scrollPositions.get(nextKey) ?? 0;
      startRestore(target);
    };

    viewport.addEventListener("scroll", handleScroll, { passive: true });
    const unsubscribe = subscribeHistory(handleNavigation);

    return () => {
      cleanupRestore();
      unsubscribe();
      viewport.removeEventListener("scroll", handleScroll);
    };
  }, [containerRef, enabled]);
}
