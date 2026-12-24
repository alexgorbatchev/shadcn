import type { ComponentProps, JSX } from "react";
import { Button } from "../../Button.js";
interface IShowMoreButtonProps extends Pick<ComponentProps<typeof Button>, "size"> {
    isExpanded: boolean;
    onExpandedChange: (isExpanded: boolean) => void;
    /** Id of the list or text the button folds. */
    controls: string;
    /** Says how much the folded state hides, such as "Show 3 more". */
    moreLabel: string;
}
/** Folds and unfolds the rest of a list or an output that starts shortened. */
export declare function ShowMoreButton({ isExpanded, onExpandedChange, controls, moreLabel, size, }: IShowMoreButtonProps): JSX.Element;
export {};
