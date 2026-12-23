import type { ICommandSource } from "../../command-core/types.js";
type CommandSourceProps<TContext> = Omit<ICommandSource<TContext>, "id"> & {
    /** Defaults to the group. */
    id?: string;
};
/** Lets the palette search an app's own content while the component is mounted. */
export declare function useCommandSource<TContext>({ group, id, minimumLength, search, }: CommandSourceProps<TContext>): void;
export {};
