import { useIsoLayoutEffect } from "@base-ui/utils/useIsoLayoutEffect";
import { useRef } from "react";
import type { ICommandSource } from "../../command-core/types.js";
import { useCommandRegistry } from "./useCommandRegistry.js";

type CommandSourceProps<TContext> = Omit<ICommandSource<TContext>, "id"> & {
  /** Defaults to the group. */
  id?: string;
};

/** Lets the palette search an app's own content while the component is mounted. */
export function useCommandSource<TContext>({
  group,
  id = group,
  minimumLength,
  search,
}: CommandSourceProps<TContext>): void {
  const commands = useCommandRegistry();
  const latest = useRef(search);
  useIsoLayoutEffect(() => {
    latest.current = search;
  });
  useIsoLayoutEffect(
    () =>
      commands.addSource({
        id,
        group,
        minimumLength,
        search: (query, request: Parameters<typeof search>[1]) => latest.current(query, request),
      }),
    [commands, id, group, minimumLength],
  );
}
