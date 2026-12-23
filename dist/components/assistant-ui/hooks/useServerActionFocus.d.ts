import type { RefObject } from "react";
interface IServerActionFocus {
    actionRef: RefObject<HTMLButtonElement | null>;
    onActionFocus(element: Element): void;
}
export declare function useServerActionFocus(): IServerActionFocus;
export {};
