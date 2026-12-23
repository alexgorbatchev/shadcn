import { type RefObject } from "react";
interface IComposerMenuFit {
    shift: number;
    maxWidth: number;
}
type ComposerMenuAlignment = "start" | "end";
type ComposerMenuFit = IComposerMenuFit | null;
export declare function useFitInComposer(menuRef: RefObject<HTMLDivElement | null>, align: ComposerMenuAlignment): ComposerMenuFit;
export {};
