import type { ICommandPaletteModel, ICommandPaletteOptions, ICommands } from "./types.js";
/**
 * The state of a command palette, without any UI: what is listed for a query, a command's options, recent commands and
 * the results of sources, which may arrive later. Create one when the palette opens; it keeps acting on what was
 * selected then.
 */
export declare function createPaletteModel<TContext>(commands: ICommands<TContext>, { recentLimit, recentHeading, groupLimit, searchDelay, commandId, }?: ICommandPaletteOptions): ICommandPaletteModel;
