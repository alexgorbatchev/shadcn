import type { RefObject } from "react";
interface ICustomServersSection {
    showForm: boolean;
    listRef: RefObject<HTMLDivElement | null>;
    addTriggerRef: RefObject<HTMLButtonElement | null>;
    onListFocus(list: Element, element: Element): void;
    openForm: VoidFunction;
    closeForm: VoidFunction;
}
export declare function useCustomServersSection(): ICustomServersSection;
export {};
