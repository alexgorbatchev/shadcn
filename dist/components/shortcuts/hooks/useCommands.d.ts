import { type RefObject } from "react";
import type { ICommand } from "../../command-core/types.js";
export interface IUseCommandsOptions {
    /** Offers the shortcuts only while focus is inside this element. */
    within?: RefObject<Element | null>;
    /** Switches off the shortcuts, and hides the commands, of everything added earlier. */
    exclusive?: boolean;
}
/**
 * Offers commands while the component is mounted. Pass the list as it is on every render: each command then runs with
 * the component's current props and state.
 */
export declare function useCommands<TContext>(list: readonly ICommand<TContext>[], { within, exclusive }?: IUseCommandsOptions): void;
