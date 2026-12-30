import { useEffect, useRef, type HTMLAttributes, type MouseEvent, type PointerEvent } from "react";

/** How far a finger moves, in CSS pixels, before it drags instead of tapping. */
const DRAG_THRESHOLD = 6;
/** How close to the scroller's edge, in CSS pixels, a finger scrolls it. */
const SCROLL_EDGE = 48;
/** How far the scroller moves per frame, in CSS pixels, with the finger at its very edge. */
const SCROLL_SPEED = 12;

interface ITouchPress {
  source: HTMLElement;
  pointerId: number;
  x: number;
  y: number;
}
interface ITouchDragging extends ITouchPress {
  transfer: DataTransfer;
  over: Element | null;
  isAccepted: boolean;
  scroller: Element | null;
  frame: number;
}
interface ITouchDragOptions {
  /** Called with the finger's place in the viewport as it moves, since the browser draws no drag image. */
  onMove: (x: number, y: number) => void;
}
export interface ITouchDrag {
  /** Whether a finger is down on the source, so a drag the browser starts itself from a long-press can be refused. */
  isPressed: () => boolean;
  props: Pick<
    HTMLAttributes<HTMLElement>,
    "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel" | "onContextMenu"
  >;
}

function findScroller(element: Element): Element | null {
  for (let parent = element.parentElement; parent; parent = parent.parentElement) {
    if (parent.scrollHeight > parent.clientHeight && /auto|scroll/.test(getComputedStyle(parent).overflowY))
      return parent;
  }
  return document.scrollingElement;
}

function getScrollStep(scroller: Element, y: number): number {
  const isPage = scroller === document.scrollingElement;
  const bounds = scroller.getBoundingClientRect();
  const top = isPage ? 0 : Math.max(0, bounds.top);
  const bottom = isPage ? window.innerHeight : Math.min(window.innerHeight, bounds.bottom);
  const intoTop = Math.min(1, (top + SCROLL_EDGE - y) / SCROLL_EDGE);
  const intoBottom = Math.min(1, (y - (bottom - SCROLL_EDGE)) / SCROLL_EDGE);
  if (intoTop > 0) return -SCROLL_SPEED * intoTop;
  return intoBottom > 0 ? SCROLL_SPEED * intoBottom : 0;
}

/**
 * Lets a finger drag at once from an element that already is a drag source, by sending the browser's own drag events
 * from its touches, so drop targets need nothing extra. Browsers start their own touch drag only after a long-press,
 * and some not at all. The element needs `touch-action: none`.
 */
export function useTouchDrag({ onMove }: ITouchDragOptions): ITouchDrag {
  const press = useRef<ITouchPress | null>(null);
  const drag = useRef<ITouchDragging | null>(null);

  const send = (target: Element, type: string, current: ITouchDragging, relatedTarget?: Element | null): boolean =>
    target.dispatchEvent(
      new DragEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        clientX: current.x,
        clientY: current.y,
        dataTransfer: current.transfer,
        relatedTarget,
      }),
    );

  const track = (current: ITouchDragging): void => {
    const next = document.elementFromPoint(current.x, current.y);
    if (current.over && current.over !== next) send(current.over, "dragleave", current, next);
    current.over = next;
    // As in a browser's own drag, a target accepts by cancelling the event.
    current.isAccepted = next !== null && !send(next, "dragover", current);
  };

  const finish = (isDropped: boolean): void => {
    const current = drag.current;
    press.current = null;
    drag.current = null;
    if (!current) return;
    cancelAnimationFrame(current.frame);
    if (current.over) {
      if (isDropped && current.isAccepted) send(current.over, "drop", current);
      else send(current.over, "dragleave", current, null);
    }
    send(current.source, "dragend", current);
  };

  // Runs every frame, because a finger held still at the edge keeps scrolling and passes over new targets.
  const scroll = (): void => {
    const current = drag.current;
    if (!current) return;
    if (current.scroller) {
      const before = current.scroller.scrollTop;
      current.scroller.scrollTop = before + getScrollStep(current.scroller, current.y);
      if (current.scroller.scrollTop !== before) track(current);
    }
    current.frame = requestAnimationFrame(scroll);
  };

  const latestFinish = useRef(finish);
  latestFinish.current = finish;
  useEffect(() => () => latestFinish.current(false), []);

  return {
    isPressed: () => press.current !== null,
    props: {
      onPointerDown: (event: PointerEvent<HTMLElement>) => {
        if (event.pointerType !== "touch" || !event.isPrimary) return;
        press.current = {
          source: event.currentTarget,
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY,
        };
        // The source hears the finger wherever it goes.
        event.currentTarget.setPointerCapture(event.pointerId);
      },
      onPointerMove: (event: PointerEvent<HTMLElement>) => {
        const start = press.current;
        if (!start || start.pointerId !== event.pointerId) return;
        if (!drag.current) {
          if (Math.hypot(event.clientX - start.x, event.clientY - start.y) < DRAG_THRESHOLD) return;
          const started: ITouchDragging = {
            ...start,
            transfer: new DataTransfer(),
            over: null,
            isAccepted: false,
            scroller: findScroller(start.source),
            frame: 0,
          };
          if (!send(start.source, "dragstart", started)) {
            press.current = null;
            return;
          }
          started.frame = requestAnimationFrame(scroll);
          drag.current = started;
        }
        drag.current.x = event.clientX;
        drag.current.y = event.clientY;
        onMove(event.clientX, event.clientY);
        track(drag.current);
      },
      onPointerUp: () => finish(true),
      onPointerCancel: () => finish(false),
      // The browser's own long-press menu would end the touch.
      onContextMenu: (event: MouseEvent<HTMLElement>) => {
        if (press.current) event.preventDefault();
      },
    },
  };
}
