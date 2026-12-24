/** The keyboard a shortcut is matched and labelled for; `Mod` is Command on a Mac and Control elsewhere. */
export type ShortcutPlatform = "mac" | "windows" | "linux";
/** What started a command. */
export type CommandTrigger = "shortcut" | "palette" | "menu" | "button" | "script";
/** A place that lists commands. */
export type CommandSurface = "palette" | "shortcuts";
/**
 * A function of the app's context. The method form lets a registry whose context type is not known, such as the one
 * React components read from a provider, hold commands written for the app's own context.
 */
export type ContextFunction<TContext, TResult> = {
    bivarianceHack(context: TContext): TResult;
}["bivarianceHack"];
export type CommandText<TContext> = string | ContextFunction<TContext, string>;
/** A held command returns the function to call on release; any other result passes through to whoever ran it. */
export type CommandRun<TContext> = {
    bivarianceHack(context: TContext, trigger: CommandTrigger): unknown;
}["bivarianceHack"];
export interface ICommand<TContext = unknown> {
    /** Unique and stable: people's saved shortcuts, menus, buttons and scripts refer to it. */
    id: string;
    label: CommandText<TContext>;
    description?: CommandText<TContext>;
    /** The heading the command is listed under. */
    group?: string;
    /** Other words people may search for. */
    keywords?: readonly string[];
    /**
     * The default shortcuts, such as `Mod+K`, `?`, `Shift+Enter` or the sequence `G H`. `[` is the character and
     * `[BracketLeft]` the key at that position, whatever it types.
     */
    shortcuts?: readonly string[];
    /**
     * Whether the command is offered. `true` runs it. A string refuses it with that reason, which lists, menus and
     * buttons show and its shortcut announces. `false` leaves it out, and its shortcut goes to the next command that
     * uses it.
     */
    when?: ContextFunction<TContext, boolean | string>;
    /** Treats `run` as the key going down: it returns the function to call when the key comes up or focus leaves. */
    hold?: boolean;
    /** Runs again for every repeat while the shortcut is held down. */
    repeat?: boolean;
    /** Runs the shortcut while a text field has focus even when the key would type or edit there. */
    inText?: boolean;
    /** Leaves the command out of these lists; it still runs. */
    hiddenFrom?: readonly CommandSurface[];
    /**
     * Choices to make before anything runs, such as the rating to set. Menus show them as a submenu and the palette as a
     * second step. Each choice is a command of its own, with its own shortcuts.
     */
    options?: ContextFunction<TContext, readonly ICommand<TContext>[]>;
    /** What to do. A command whose `options` make the choice needs none. */
    run?: CommandRun<TContext>;
}
/** What people can see of a command right now. */
export interface ICommandEntry {
    id: string;
    label: string;
    description?: string;
    group?: string;
    keywords: readonly string[];
    /** The shortcuts in effect after the person's own changes. */
    shortcuts: readonly string[];
    /** The `shortcuts` that work: single-key ones are left out while they are switched off. */
    activeShortcuts: readonly string[];
    /** The shortcuts without the person's own changes. */
    defaultShortcuts: readonly string[];
    /** Why the command cannot run. */
    disabledReason?: string;
    hiddenFrom: readonly CommandSurface[];
    options?: readonly ICommandEntry[];
}
export interface ICommandLayerOptions {
    /** Offers the shortcuts only while focus is inside this element. */
    within?: Element | (() => Element | null | undefined);
    /** Switches off the shortcuts, and hides the commands, of every layer added earlier. */
    exclusive?: boolean;
}
/** Shortcuts by command ID. They replace the command's own; an empty list leaves it without one. */
export type ShortcutKeymap = Readonly<Record<string, readonly string[]>>;
/** A named set of shortcuts to choose in place of the commands' own, such as another application's. */
export interface IShortcutPreset {
    id: string;
    label: string;
    keymap: ShortcutKeymap;
}
export interface IShortcutSettings {
    /** The person's own shortcuts. */
    keymap: ShortcutKeymap;
    /** Whether shortcuts that start with a plain character, such as `J` or `G H`, work. */
    isSingleKeyEnabled: boolean;
    presetId?: string;
}
export type CommandRunResult = {
    hasRun: true;
    value: unknown;
} | {
    hasRun: false;
    reason: string;
};
export interface ICommandRunEvent {
    id: string;
    label: string;
    trigger: CommandTrigger;
}
export interface ICommandRefusal extends ICommandRunEvent {
    reason: string;
}
export interface ICommandSourceQuery<TContext> {
    context: TContext;
    /** Aborts once the query changes or the palette closes. */
    signal: AbortSignal;
}
/** Content the palette searches besides commands, such as pages or files. */
export interface ICommandSource<TContext = unknown> {
    id: string;
    /** The heading its results are listed under. */
    group: string;
    /** Characters needed before it is asked. Defaults to 1. */
    minimumLength?: number;
    /** Returns the matches, best first. */
    search: {
        bivarianceHack(query: string, request: ICommandSourceQuery<TContext>): readonly ICommand<TContext>[] | Promise<readonly ICommand<TContext>[]>;
    }["bivarianceHack"];
}
export interface IShortcutConflict {
    id: string;
    label: string;
    /** The other command's shortcut, which may be the start of the new one or start with it. */
    shortcut: string;
}
export interface ICommandsOptions<TContext> {
    /** Reads the app state that commands act on. It is called whenever a command is listed or run. */
    context: () => TContext;
    platform?: ShortcutPlatform;
    presets?: readonly IShortcutPreset[];
    /** The person's saved settings. */
    settings?: Partial<IShortcutSettings>;
    /** Saves the settings. */
    onSettingsChange?: (settings: IShortcutSettings) => void;
    /**
     * Leaves a key press to the page. It is asked after the built-in rules for text fields, widgets and dialogs, for
     * content that handles its own keys, such as an embedded editor.
     */
    isKeyTaken?: (event: KeyboardEvent, command: ICommandEntry) => boolean;
    onRun?: (event: ICommandRunEvent) => void;
    onRefused?: (refusal: ICommandRefusal) => void;
}
/** A command that ran. */
export interface ICommandRecent<TContext = unknown> {
    id: string;
    /** The command itself when a source found it, since only the source knows it. */
    found?: ICommand<TContext>;
}
/** The commands as they were when a palette opened: they keep acting on what was selected then. */
export interface ICommandCapture<TContext = unknown> {
    context: TContext;
    entries: readonly ICommandEntry[];
    /** The commands run most recently, latest first. */
    recents: readonly ICommandRecent<TContext>[];
    sources: readonly ICommandSource<TContext>[];
    /** Describes a command a source returned. */
    describe(command: ICommand<TContext>): ICommandEntry | undefined;
    run(id: string, trigger?: CommandTrigger): CommandRunResult;
    /** Runs a command a source returned. */
    runCommand(command: ICommand<TContext>, trigger?: CommandTrigger): CommandRunResult;
}
export interface ICommands<TContext = unknown> {
    readonly platform: ShortcutPlatform;
    readonly presets: readonly IShortcutPreset[];
    /**
     * Adds a layer of commands and returns the function that removes it. Pass a function to have the list read each time
     * it is needed. Later layers win over earlier ones, and the area closest to the focus over both.
     */
    add(commands: readonly ICommand<TContext>[] | (() => readonly ICommand<TContext>[]), options?: ICommandLayerOptions): () => void;
    /** Adds content for the palette to search and returns the function that removes it. */
    addSource(source: ICommandSource<TContext>): () => void;
    /**
     * Receives the ID of a command that was run without choosing one of its options, to ask for the choice. The palette
     * does this by listing the options. Returns the function that stops.
     */
    addChooser(chooser: (id: string) => void): () => void;
    /** Hears every refusal, to tell people why nothing happened. Returns the function that stops. */
    addRefusalListener(listener: (refusal: ICommandRefusal) => void): () => void;
    /**
     * Every command on offer, options excluded. The list changes only when something people can see does. Without a
     * subscriber, the commands are first read here.
     */
    getEntries(): readonly ICommandEntry[];
    /** One command or option, whether or not an exclusive layer hides it. */
    getEntry(id: string): ICommandEntry | undefined;
    /** Runs a command now, or says why it cannot run. Every trigger goes through the same checks. */
    run(id: string, trigger?: CommandTrigger): CommandRunResult;
    /** Fixes the current context, so what a palette runs acts on what was selected when it opened. */
    capture(): ICommandCapture<TContext>;
    /** Reads labels and availability again. Call it when the state they depend on changes. */
    refresh(): void;
    subscribe(listener: () => void): () => void;
    /** Runs shortcuts pressed in a window until the returned function is called. */
    listen(target: Window): () => void;
    getSettings(): IShortcutSettings;
    setSettings(settings: Partial<IShortcutSettings>): void;
    /** Commands in the same place that already use a shortcut, or one that starts it or that it starts. */
    findConflicts(id: string, shortcut: string): readonly IShortcutConflict[];
}
export interface IShortcutLabel {
    /** The keycaps of each step: one step, or several for a sequence. */
    steps: readonly (readonly string[])[];
    /** The whole shortcut in words, such as `Cmd+K` or `G then H`. */
    text: string;
    /** The `aria-keyshortcuts` value; a sequence has none. */
    aria?: string;
}
export interface IPaletteItem {
    entry: ICommandEntry;
    /** Unique in the list; a recent command is listed apart from its own group. */
    key: string;
    /** The command whose option this is, for an option found by searching from the first step. */
    parentLabel?: string;
    /** The keyword that matched when nothing people can see did. */
    matchedKeyword?: string;
}
export interface IPaletteGroup {
    heading?: string;
    items: readonly IPaletteItem[];
    /** How many more matches there are than `items` holds. */
    hiddenCount: number;
}
export interface IPaletteState {
    query: string;
    groups: readonly IPaletteGroup[];
    /** The command whose options are listed. */
    parent?: ICommandEntry;
    isLoading: boolean;
    /** The groups of the sources that failed to answer. */
    failedGroups: readonly string[];
}
export interface ICommandPaletteOptions {
    /** How many recent commands head the list before anything is typed. Defaults to 5; 0 leaves them out. */
    recentLimit?: number;
    recentHeading?: string;
    /** The most items a group shows. Defaults to 50. */
    groupLimit?: number;
    /** How long typing must pause before sources are asked, in milliseconds. Defaults to 120. */
    searchDelay?: number;
    /** Starts with the options of this command. */
    commandId?: string;
}
/** What a palette shows, without any UI. */
export interface ICommandPaletteModel {
    getState(): IPaletteState;
    subscribe(listener: () => void): () => void;
    setQuery(query: string): void;
    /**
     * Chooses an item. An item with options lists them and returns nothing. Any other returns the function that runs it,
     * to call once the palette has closed and focus is back where it was.
     */
    choose(item: IPaletteItem): (() => CommandRunResult) | undefined;
    /** Returns from a command's options to the first step. */
    back(): void;
    /** Stops pending searches. */
    dispose(): void;
}
export interface IShortcutRecorderOptions {
    platform: ShortcutPlatform;
    /** Receives the shortcut so far. A second key pressed soon after the first makes a sequence. */
    onChange: (shortcut: string) => void;
    /** Reports a key press no shortcut can be made of. */
    onReject?: () => void;
    /** Escape was pressed. */
    onCancel?: () => void;
    /** Recording stopped because Tab was pressed, so that focus can move on, or because the window lost focus. */
    onLeave?: () => void;
}
