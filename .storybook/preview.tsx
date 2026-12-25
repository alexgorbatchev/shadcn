import type { Preview } from "@storybook/react-vite";
import { PreviewFrame } from "./PreviewFrame";
import { DocsCodeBlock } from "./components/DocsCodeBlock";
import { DocsControls } from "./components/DocsControls";
import { ThemedDocsContainer } from "./components/ThemedDocsContainer";
import { expect } from "storybook/test";
import { MINIMAL_VIEWPORTS } from "storybook/viewport";
import { DEFAULT_THEME_PRESET, THEME_PRESETS } from "../src/theme/constants";
import { PortalProvider } from "../src/components/PortalProvider";
import { findBorderlessTextButtons } from "./controlBoundary";
import { findMismatchedSiblingHeights } from "./controlHeights";
import "./preview.css";

function isEmbedded(): boolean {
  return typeof window !== "undefined" && new URLSearchParams(window.location.search).get("embed") === "true";
}

const preview: Preview = {
  afterEach: ({ viewMode }) => {
    // Docs and site embeds skip play. Their state belongs to the visitor, including deliberate counterexamples.
    if (viewMode === "docs" || isEmbedded()) return;
    expect(findBorderlessTextButtons(document.body), "text buttons without a visible affordance").toEqual([]);
    expect(findMismatchedSiblingHeights(document.body), "sibling controls of different heights").toEqual([]);
  },
  tags: ["autodocs", "!test"],
  initialGlobals: { theme: "dark", density: "comfortable", preset: DEFAULT_THEME_PRESET },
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
  },
  parameters: {
    docs: { container: ThemedDocsContainer, components: { Controls: DocsControls, pre: DocsCodeBlock } },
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
    (Story, context) => (
      <PreviewFrame
        embedded={isEmbedded()}
        wide={context.tags.includes("landing") || context.tags.includes("wide") || context.parameters.wide === true}
        preset={THEME_PRESETS.find(({ value }) => value === context.globals.preset)?.value}
        theme={context.globals.theme === "light" ? "light" : context.globals.theme === "system" ? "system" : "dark"}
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
    ),
  ],
};

export default preview;
