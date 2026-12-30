import { type HTMLAttributes } from "react";
interface ITouchDragOptions {
    /** Called with the finger's place in the viewport as it moves, since the browser draws no drag image. */
    onMove: (x: number, y: number) => void;
}
export interface ITouchDrag {
    /** Whether a finger is down on the source, so a drag the browser starts itself from a long-press can be refused. */
    isPressed: () => boolean;
    props: Pick<HTMLAttributes<HTMLElement>, "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel" | "onContextMenu">;
}
/**
 * Lets a finger drag at once from an element that already is a drag source, by sending the browser's own drag events
 * from its touches, so drop targets need nothing extra. Browsers start their own touch drag only after a long-press,
 * and some not at all. The element needs `touch-action: none`.
 */
export declare function useTouchDrag({ onMove }: ITouchDragOptions): ITouchDrag;
export {};
