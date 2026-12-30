import { type RefObject } from "react";
/**
 * Keeps an element that fills the browser window above the on-screen keyboard. iOS Safari, and Android browsers without
 * `interactive-widget=resizes-content` in the page's viewport tag, lay the keyboard over the page: `dvh` keeps its size
 * and the browser pans to the focused field, which pushes the top of the element off screen. While the keyboard is open,
 * this limits the element to the visible height and moves it to the visible top. The element must be `position: relative`.
 */
export declare function useKeyboardFit(ref: RefObject<HTMLElement | null>, enabled: boolean): void;
