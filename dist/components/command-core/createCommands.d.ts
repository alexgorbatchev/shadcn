import type { ICommands, ICommandsOptions } from "./types.js";
/**
 * Holds an app's commands and runs them, without React. Shortcuts, palettes, menus, buttons and scripts all go through
 * the same checks, so a command that cannot run says why wherever it was started.
 */
export declare function createCommands<TContext>({ context: readContext, platform, presets, settings: savedSettings, onSettingsChange, isKeyTaken, onRun, onRefused, }: ICommandsOptions<TContext>): ICommands<TContext>;
