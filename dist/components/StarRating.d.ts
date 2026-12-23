import { type ReactElement } from "react";
import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
interface IStarRatingProps extends IDensityProps, IAnalyticsProps {
    label: string;
    value: number;
    disabled?: boolean;
    /** Shows the rating without letting it change. Unlike `disabled`, nothing fades. */
    readOnly?: boolean;
    /**
     * Whether the stars take a tab stop. Turn it off where the rating is a pointer affordance of a larger keyboard
     * target, such as a data-grid row that rates its track with its own keys.
     */
    focusable?: boolean;
    /**
     * When a rating is written. `change` (the default) reports every move, including arrow keys. `confirm` lets arrow
     * keys move a draft and reports it once, on Enter, Space, a click or leaving the stars, so a rating that saves on
     * change is never written by the first arrow press.
     */
    commit?: "change" | "confirm";
    /** Whether Unrated is offered; turn it off where clearing a rating is a separate, confirmed action. */
    clearable?: boolean;
    /** A confirmed rating is saving; the stars stay enabled and keep focus, and announce that they are busy. */
    busy?: boolean;
    /** In `confirm` mode, called when the current rating is chosen again, such as a click on the lit last star. */
    onReselect?: (value: number) => void;
    onValueChange: (value: number) => void;
}
/** Five stars and Unrated as one radio group; compact density draws it to fit a single-line row. */
export declare function StarRating({ analytics, label, value, disabled, readOnly, density: densityProp, focusable, commit, clearable, busy, onReselect, onValueChange, }: IStarRatingProps): ReactElement;
export {};
