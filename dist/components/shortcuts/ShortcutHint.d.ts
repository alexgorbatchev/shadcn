import type { ReactElement } from "react";
import type { IDensityProps } from "../../density/types.js";
interface IShortcutKeysProps extends IDensityProps {
    /** A shortcut as commands write it, such as `Mod+K`. */
    shortcut: string;
    /**
     * Hides the keys from assistive technology, for a control that names them with `aria-keyshortcuts` so that they stay
     * out of its name.
     */
    isDecorative?: boolean;
}
/** A shortcut as keycaps, named for the person's keyboard. */
export declare function ShortcutKeys({ shortcut, isDecorative, density }: IShortcutKeysProps): ReactElement;
type ShortcutHintProps = Omit<IShortcutKeysProps, "shortcut"> & {
    commandId: string;
};
/** The keys that run a command now, or nothing when it has none. */
export declare function ShortcutHint({ commandId, ...props }: ShortcutHintProps): ReactElement | null;
export {};
