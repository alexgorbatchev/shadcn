import type { ICommand, ICommandEntry, IShortcutPreset, IShortcutSettings, ShortcutPlatform } from "./types.js";
export interface IShortcutRules {
    platform: ShortcutPlatform;
    settings: IShortcutSettings;
    preset?: IShortcutPreset;
}
interface IShortcutSets {
    /** The shortcuts without the person's own changes. */
    defaults: readonly string[];
    /** The shortcuts in effect. */
    current: readonly string[];
    /** The ones that work now. */
    active: readonly string[];
}
export declare function resolveShortcuts<TContext>(command: ICommand<TContext>, { platform, settings, preset }: IShortcutRules): IShortcutSets;
/** Describes a command for a context, or returns nothing when it is not offered. */
export declare function resolveCommand<TContext>(command: ICommand<TContext>, context: TContext, rules: IShortcutRules): ICommandEntry | undefined;
export {};
