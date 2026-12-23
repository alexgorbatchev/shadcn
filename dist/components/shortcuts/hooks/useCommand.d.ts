import type { ICommandEntry } from "../../command-core/types.js";
/** One command or option by ID, or nothing while it is not offered. */
export declare function useCommand(id: string): ICommandEntry | undefined;
