import type { IAnalyticsProps } from "../analytics/types.js";
import type { IDensityProps } from "../density/types.js";
import { type ReactElement, type ReactNode } from "react";
/** `"mixed"` is a value that only some of the chip's targets hold, such as a tag on 2 of 3 selected tracks. */
export type ToggleChipPressed = boolean | "mixed";
export interface IToolbarToggleChipProps extends IDensityProps, IAnalyticsProps {
    /** The chip's name, which is also its accessible name. */
    children: ReactNode;
    pressed: ToggleChipPressed;
    /** Called with `true` when an unpressed or mixed chip is activated, `false` when a pressed one is. */
    onPressedChange: (pressed: boolean) => void;
    /** A key that toggles the chip elsewhere, shown after the name and exposed as `aria-keyshortcuts`. */
    shortcut?: string;
    /** Extra text after the name, such as "2 of 3"; it becomes part of the accessible name. */
    detail?: ReactNode;
    /** A CSS color drawn as a swatch before the name, for color choices. */
    swatch?: string;
    /** Hides the name visually and keeps it as the accessible name, for compact swatches. */
    hideLabel?: boolean;
    /** Disables activation while keeping the chip focusable and explaining why on focus or hover. */
    disabledReason?: string;
    /**
     * Whether a pointer press moves focus to the chip. Turn it off where the chip acts on something another region owns,
     * such as a list whose keys should keep working after a click.
     */
    focusOnPointer?: boolean;
    /**
     * Whether Space activates the chip. Turn it off where Space belongs to the surrounding application, such as a player
     * whose transport key is Space; Enter still activates the chip, and Space reaches the application's listeners with its
     * default intact. The chip then carries `data-space-activates="false"` for key handlers that defer to native controls.
     */
    spaceActivates?: boolean;
    className?: string;
}
/**
 * A tri-state toggle button for a `Toolbar`: pressed, unpressed or mixed (`aria-pressed="mixed"`), with an optional
 * shortcut key, detail text and color swatch. Activating a mixed chip presses it, so every target gains the value.
 */
export declare function ToolbarToggleChip({ analytics, density, children, pressed, onPressedChange, shortcut, detail, swatch, hideLabel, disabledReason, focusOnPointer, spaceActivates, className, }: IToolbarToggleChipProps): ReactElement;
