import type { PointerEvent } from "react";
interface ICardSpotlightHandlers {
    onPointerMove: (event: PointerEvent<HTMLElement>) => void;
    onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
}
export declare function useCardSpotlight(): ICardSpotlightHandlers;
export {};
