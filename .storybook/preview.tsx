import type { Preview } from "@storybook/react-vite";
import type { Addon_OptionsParameterV7 } from "storybook/internal/types";
import { PreviewFrame } from "./PreviewFrame";
import { ThemedDocsContainer } from "./components/ThemedDocsContainer";
import { expect } from "storybook/test";
import { THEME_PRESETS } from "../src/theme/constants";
import { findBorderlessTextButtons } from "./controlBoundary";
import { findMismatchedSiblingHeights } from "./controlHeights";
import "./preview.css";

function isEmbedded(): boolean {
  return typeof window !== "undefined" && new URLSearchParams(window.location.search).get("embed") === "true";
}

// Storybook extracts the comparator as JavaScript, so give it its types from the containing object.
const preview: Preview & { parameters: { options: Addon_OptionsParameterV7 } } = {
  afterEach: ({ viewMode }) => {
    // Docs and site embeds skip play. Their state belongs to the visitor, including deliberate counterexamples.
    if (viewMode === "docs" || isEmbedded()) return;
    expect(findBorderlessTextButtons(document.body), "text buttons without a visible affordance").toEqual([]);
    expect(findMismatchedSiblingHeights(document.body), "sibling controls of different heights").toEqual([]);
  },
  tags: ["autodocs", "!test"],
  initialGlobals: { theme: "dark", density: "comfortable", preset: "devhost" },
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
    options: {
      // Storybook opens the first entry. Only the showcase puts its canvas before Docs.
      storySort: (a, b) => {
        const first = a.tags?.includes("landing") ?? false;
        const second = b.tags?.includes("landing") ?? false;
        if (first !== second) return first ? -1 : 1;
        if (first) return Number(a.type === "docs") - Number(b.type === "docs");
        return a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "accent" });
      },
    },
    docs: { container: ThemedDocsContainer },
    layout: "fullscreen",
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
        wide={context.tags.includes("landing")}
        preset={THEME_PRESETS.find(({ value }) => value === context.globals.preset)?.value}
        theme={context.globals.theme === "light" ? "light" : context.globals.theme === "system" ? "system" : "dark"}
        density={
          context.globals.density === "compact" || context.globals.density === "touch"
            ? context.globals.density
            : "comfortable"
        }
      >
        <Story />
      </PreviewFrame>
    ),
  ],
};

export default preview;
