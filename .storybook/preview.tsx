import { INTERNAL_DEFAULT_PROJECT_ANNOTATIONS, type Preview } from "storybook-react-rsbuild";
import { isValidElement } from "react";
import { ThemeRootContext } from "../src/theme/ThemeContext";
import type { IThemeProviderProps } from "../src/components/ThemeProvider";
import { PreviewFrame } from "./PreviewFrame";
import { DocsCodeBlock } from "./components/DocsCodeBlock";
import { DocsControls } from "./components/DocsControls";
import { DocsTitle } from "./components/DocsTitle";
import { ThemedDocsContainer } from "./components/ThemedDocsContainer";
import { configure, expect } from "storybook/test";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";
import { DEFAULT_THEME_PRESET, THEME_PRESETS } from "../src/theme/constants";
import { PortalProvider } from "../src/components/PortalProvider";
import { findBorderlessTextButtons } from "./controlBoundary";
import { findMismatchedSiblingHeights } from "./controlHeights";
import { assertIconAlignment } from "../src/testing";
import "./preview.css";

function isEmbedded(): boolean {
  return typeof window !== "undefined" && new URLSearchParams(window.location.search).get("embed") === "true";
}

// Isolated Docs examples load the regular story URL. Request Storybook's embed mode
// before it decides whether to run the play function and move the reader's focus.
if (typeof window !== "undefined" && window.frameElement?.closest("#storybook-docs") && !isEmbedded()) {
  const url = new URL(window.location.href);
  url.searchParams.set("embed", "true");
  window.history.replaceState(window.history.state, "", url);
}

// `waitFor` and `findBy` stop as soon as they succeed. The default limit of one second is shorter than a fade or a focus
// change can take while the machine is busy with other suites.
configure({ asyncUtilTimeout: 10_000 });

const preview: Preview = {
  mount: (context) => async (ui) => {
    const canvas = await INTERNAL_DEFAULT_PROJECT_ANNOTATIONS.mount!(context)(ui);
    const doc = context.canvasElement.ownerDocument;
    // On a cold load React commits before the first layout. Plays need the mounted
    // event handlers and the same font metrics as subsequent interactions.
    if (context.viewMode === "story" && !isEmbedded() && !doc.hidden) {
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      await doc.fonts.ready;
    }
    return canvas;
  },
  afterEach: ({ viewMode }) => {
    // Docs and site embeds skip play. Their state belongs to the visitor, including deliberate counterexamples.
    if (viewMode === "docs" || isEmbedded()) return;
    expect(findBorderlessTextButtons(document.body), "text buttons without a visible affordance").toEqual([]);
    expect(findMismatchedSiblingHeights(document.body), "sibling controls of different heights").toEqual([]);
    assertIconAlignment(document.body);
  },
  tags: ["autodocs", "!test"],
  initialGlobals: { theme: "dark", density: "comfortable", preset: DEFAULT_THEME_PRESET, focusRing: "quiet" },
  globalTypes: {
    preset: {
      description: "Design preset",
      toolbar: {
        title: "Design",
        icon: "paintbrush",
        dynamicTitle: true,
        items: THEME_PRESETS.map(({ value, label }) => {
          // Keep parenthetical details in the menu so the selected preset fits on narrow screens.
          const [title, right] = label.split(/ (?=\()/);
          return { value, title, right };
        }),
      },
    },
    theme: {
      description: "Color scheme",
      toolbar: {
        title: "Theme",
        icon: "circlehollow",
        dynamicTitle: true,
        items: [
          { value: "dark", title: "Dark" },
          { value: "light", title: "Light" },
          { value: "system", title: "System" },
        ],
      },
    },
    density: {
      description: "Component density",
      toolbar: {
        title: "Density",
        icon: "grow",
        dynamicTitle: true,
        items: [
          { value: "compact", title: "Compact" },
          { value: "comfortable", title: "Comfortable" },
          { value: "touch", title: "Touch" },
        ],
      },
    },
    // Last, so the older tools keep their place on a phone.
    focusRing: {
      description: "Keyboard focus style",
      toolbar: {
        title: "Focus",
        icon: "accessibility",
        dynamicTitle: true,
        items: [
          { value: "quiet", title: "Quiet focus" },
          { value: "bold", title: "Bold focus" },
        ],
      },
    },
  },
  argTypesEnhancers: [
    ({ initialArgs, argTypes }) => {
      // Storybook's JSON editor cannot round-trip React elements or objects with callbacks.
      const controls = { ...argTypes };
      for (const [key, value] of Object.entries(initialArgs)) {
        const arg = controls[key];
        if (!value || typeof value !== "object" || arg?.options || arg?.mapping) continue;
        if (
          isValidElement(value) ||
          Object.values(value).some((item) => typeof item === "function" || isValidElement(item))
        ) {
          controls[key] = { ...arg, name: arg?.name ?? key, control: false };
        }
      }
      return controls;
    },
  ],
  parameters: {
    docs: {
      container: ThemedDocsContainer,
      components: { Title: DocsTitle, Controls: DocsControls, pre: DocsCodeBlock },
    },
    layout: "fullscreen",
    viewport: {
      options: {
        ...MINIMAL_VIEWPORTS,
        phone: { name: "Phone", type: "mobile", styles: { width: "390px", height: "844px" } },
      },
    },
    controls: { expanded: true },
    a11y: {
      test: "error",
      context: "body",
      options: { runOnly: { type: "rule", values: ["color-contrast"] } },
    },
  },
  decorators: [
    (Story, context) => {
      const preset = THEME_PRESETS.find(({ value }) => value === context.globals.preset)?.value ?? DEFAULT_THEME_PRESET;
      const forcedTheme =
        context.globals.theme === "system" ? undefined : context.globals.theme === "light" ? "light" : "dark";
      const savesPreset = context.parameters.persistTheme === "preset" || context.parameters.persistTheme === "both";
      const savesMode = context.parameters.persistTheme === "mode" || context.parameters.persistTheme === "both";
      const theme: Omit<IThemeProviderProps, "children"> = {
        preset: savesPreset ? undefined : preset,
        defaultPreset: preset,
        forcedTheme: savesMode ? undefined : forcedTheme,
        defaultTheme: savesMode ? "dark" : "system",
        focusRing: context.globals.focusRing === "bold" ? "bold" : "quiet",
        storageKey: savesPreset || savesMode ? context.id : "shadcn-alexgorbatchev-preview",
      };
      return (
        <ThemeRootContext.Provider value={context.viewMode === "docs" ? context.canvasElement : null}>
          <PreviewFrame
            embedded={isEmbedded()}
            wide={context.tags.includes("landing") || context.tags.includes("wide")}
            theme={theme}
            density={
              context.globals.density === "compact" || context.globals.density === "touch"
                ? context.globals.density
                : "comfortable"
            }
          >
            {context.viewMode === "docs" ? (
              <PortalProvider container={context.canvasElement}>
                <Story />
              </PortalProvider>
            ) : (
              <Story />
            )}
          </PreviewFrame>
        </ThemeRootContext.Provider>
      );
    },
  ],
};

export default preview;
