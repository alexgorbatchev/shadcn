import { type KeyboardEvent, type ReactElement, type ReactNode, type Ref } from "react";
import type { IDensityProps } from "../../density/types.js";
export interface IImageGalleryItem {
    /** Stable identity of the item, such as an option value. */
    key: string;
    src: string;
    alt: string;
    /** The item's name, used in the step announcement: "Bold · 2 of 3". */
    label: string;
    /** Short consequence or caption shown on the item's card in Compare all mode. */
    description?: string;
    /** Highlights this card in Compare all mode as the currently selected choice. */
    selected?: boolean;
}
export interface IImageGalleryProps extends IDensityProps {
    items: readonly IImageGalleryItem[];
    /** The shown item's position in `items`. */
    index: number;
    onIndexChange: (index: number) => void;
    /** Width in CSS pixels the first shown image had where it was opened from; see `ImageViewer`. */
    openingWidth?: number;
    /** Accessible name of the stage, followed by the zoom percent. Defaults to the shown item's label. */
    label?: string;
    /** Accessible name of the step back button. Defaults to "Previous image". */
    previousLabel?: string;
    /** Accessible name of the step forward button. Defaults to "Next image". */
    nextLabel?: string;
    /** Further controls in the toolbar row after the stepper, such as a Choose action. */
    toolbar?: ReactNode;
    /** Content positioned over the shown image; see `ImageViewer`. */
    overlay?: ReactNode;
    imageRef?: Ref<HTMLImageElement>;
    stageRef?: Ref<HTMLDivElement>;
    /** Runs for keys on the focused stage before the gallery's own; call `preventDefault()` to replace one. */
    onStageKeyDown?: (event: KeyboardEvent<HTMLDivElement>) => void;
    /** Further `aria-keyshortcuts` of the stage, such as "R". */
    stageKeyShortcuts?: string;
    /** Controlled side-by-side mode showing every item together with synchronized scrolling. */
    compareAll?: boolean;
    /** Initial side-by-side mode when uncontrolled. Defaults to `false`. */
    defaultCompareAll?: boolean;
    onCompareAllChange?: (compareAll: boolean) => void;
    /** Offers the Compare all toggle when there are at least two items. Enabled automatically when `renderItemFooter`, `compareAll`, or `onCompareAllChange` is passed. */
    allowCompareAll?: boolean;
    /** Label of the Compare all toggle button. Defaults to "Compare all". */
    compareAllLabel?: string;
    /** Footer rendered below each item in Compare all mode, such as a per-option Choose button. */
    renderItemFooter?: (item: IImageGalleryItem, index: number) => ReactNode;
}
/**
 * Steps through a set of images in one `ImageViewer`, keeping its zoom and viewed position, so the same area of each
 * image can be compared. The toolbar holds the zoom bar, Previous, "2 of 3" and Next, an optional Compare all toggle,
 * then `toolbar`; Left and Right step on the focused stage only at Fit, where arrows do not pan. Compare all shows
 * every item side by side with synchronized scrolling and optional per-item footers. Compose it inside `MediaShell`
 * and name the shell after the shown item.
 */
export declare function ImageGallery({ items, index, onIndexChange, openingWidth, label, previousLabel, nextLabel, toolbar, overlay, imageRef, stageRef, onStageKeyDown, stageKeyShortcuts, compareAll: compareAllProp, defaultCompareAll, onCompareAllChange, allowCompareAll, compareAllLabel, renderItemFooter, density, }: IImageGalleryProps): ReactElement;
