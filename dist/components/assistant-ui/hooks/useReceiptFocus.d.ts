import { type ComponentProps, type RefObject } from "react";
type FocusHandlers = Pick<ComponentProps<"div">, "onFocusCapture" | "onBlurCapture">;
interface IReceiptFocus<T extends HTMLElement> {
    receiptRef: RefObject<T | null>;
    focusHandlers: FocusHandlers;
}
export declare function useReceiptFocus<T extends HTMLElement = HTMLElement>(handlers?: FocusHandlers): IReceiptFocus<T>;
export {};
