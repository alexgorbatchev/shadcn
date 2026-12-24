import type { IToolbarOverflow } from "./types.js";
/**
 * Finds the controls that have to move into the menu, starting from the last one, by laying the toolbar out with fewer
 * and fewer of them. It leaves the document as it was. Null means that the toolbar is not rendered, so nothing is known.
 */
export declare function measureToolbarOverflow(toolbar: Element, menuSlot: HTMLElement): IToolbarOverflow | null;
