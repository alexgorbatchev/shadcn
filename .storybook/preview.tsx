import type { Preview } from "@storybook/react-vite";
import { PreviewFrame } from "./PreviewFrame";
import { ThemedDocsContainer } from "./components/ThemedDocsContainer";
import { expect } from "storybook/test";
import { THEME_PRESETS } from "../src/theme/constants";
import { findBorderlessTextButtons } from "./controlBoundary";
import { findMismatchedSiblingHeights } from "./controlHeights";
import "./preview.css";

const preview: Preview = {
  afterEach: () => {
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
        items: THEME_PRESETS.map(({ value, label }) => ({ value, title: label })),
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
    options: { storySort: { method: "alphabetical" } },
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
