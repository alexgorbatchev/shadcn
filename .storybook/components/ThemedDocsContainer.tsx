import { DocsContainer, type DocsContainerProps } from "@storybook/addon-docs/blocks";
import { useCallback, useSyncExternalStore, type PropsWithChildren, type ReactElement } from "react";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";
import type { GlobalsUpdatedPayload } from "storybook/internal/types";
import { themes } from "storybook/theming";
import { useTernaryDarkMode } from "usehooks-ts";

export function ThemedDocsContainer({ context, children }: PropsWithChildren<DocsContainerProps>): ReactElement {
  const subscribe = useCallback(
    (onChange: () => void) => {
      context.channel.on(GLOBALS_UPDATED, onChange);
      return () => context.channel.off(GLOBALS_UPDATED, onChange);
    },
    [context.channel],
  );

  // Embedded examples broadcast their own globals on this channel. Read the
  // page's selection from its story store so they cannot retheme the Docs.
  const globals = useSyncExternalStore(subscribe, () => {
    const story = context.componentStories()[0];
    if (story) {
      const { userGlobals, globals } = context.getStoryContext(story);
      return userGlobals ?? globals;
    }
    const lastEvent: [GlobalsUpdatedPayload] | undefined = context.channel.last(GLOBALS_UPDATED);
    return lastEvent?.[0].userGlobals ?? context.projectAnnotations.initialGlobals;
  });
  const { isDarkMode } = useTernaryDarkMode({
    defaultValue: "system",
    localStorageKey: "shadcn-alexgorbatchev-preview",
  });

  const isDarkTheme = globals.theme === "system" ? isDarkMode : globals.theme !== "light";

  return (
    <div className="text-foreground" data-theme={isDarkTheme ? "dark" : "light"} data-theme-preset={globals.preset}>
      <DocsContainer context={context} theme={isDarkTheme ? themes.dark : themes.light}>
        {children}
      </DocsContainer>
    </div>
  );
}
