import { type HTMLAttributes, type RefObject } from "react";
export type ModalView = "thread" | "list";
type ModalSize = {
    readonly width: number;
    readonly height: number;
};
interface IModalSizeResult {
    size: ModalSize | null;
    reset: () => void;
    handleProps: Pick<HTMLAttributes<HTMLElement>, "onPointerDown" | "onPointerMove" | "onPointerUp" | "onPointerCancel" | "onKeyDown">;
}
export declare function useModalSize(contentRef: RefObject<HTMLDivElement | null>): IModalSizeResult;
export {};
