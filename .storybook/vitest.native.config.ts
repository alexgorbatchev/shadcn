import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { emulateColorScheme } from "./emulateColorScheme.ts";
import { emulateContrast } from "./emulateContrast.ts";
import { emulateForcedColors } from "./emulateForcedColors.ts";
import { nativeScrub } from "./nativeScrub.ts";
import { nativeSwipe } from "./nativeSwipe.ts";
import { nativeWheel } from "./nativeWheel.ts";
import { nativeTouch } from "./nativeTouch.ts";
import { beginResourceRequests, endResourceRequests } from "./nativeResourceRequests.js";
import { treeDropGeometry } from "./treeDropGeometry.ts";
import { treeHoverDrag } from "./treeHoverDrag.ts";
import { prototypeSourceAliases } from "./prototypeSourceAliases.ts";
import { browserDependencies } from "./browserDependencies.ts";

export default defineConfig({
  cacheDir: ".cache/storybook/native-tests",
  resolve: { alias: prototypeSourceAliases },
  optimizeDeps: {
    include: [
      ...browserDependencies,
      "@assistant-ui/generative-ui/react",
      "@daypicker/persian",
      "@json-render/react",
      "cssesc",
      "es-toolkit/compat/sortBy",
      "react-shiki/core",
      "react-syntax-highlighter/dist/esm/languages/prism/css",
      "react-syntax-highlighter/dist/esm/languages/prism/python",
      "react-syntax-highlighter/dist/esm/languages/prism/tsx",
      "react-syntax-highlighter/dist/esm/prism-light",
      "shiki/core",
      "shiki/engine/javascript",
      "shiki/engine/oniguruma",
      "shiki/langs",
      "shiki/themes",
      "shiki/wasm",
      "cmdk",
      "react-image-crop",
      "@base-ui/react/switch",
      "react-big-calendar",
      "date-fns",
      "@date-fns/tz",
      "@base-ui/react/number-field",
      "@assistant-ui/react-markdown",
      "remark-gfm",
      "colorjs.io",
      "diff",
      "parse-diff",
      "anser",
      "strip-ansi",
      "@assistant-ui/react",
      "@assistant-ui/store",
      "@testing-library/react",
      "@base-ui/react/dialog",
      "@base-ui/react/direction-provider",
      "@base-ui/react/input",
      "@base-ui/react/scroll-area",
      "@base-ui/react/separator",
      "@base-ui/react/slider",
      "@base-ui/react/toggle",
      "@base-ui/react/toggle-group",
      "@base-ui/utils/useAnimationFrame",
      "@base-ui/utils/useControlled",
      "@base-ui/utils/useIsoLayoutEffect",
      "@base-ui/utils/useMergedRefs",
      "@base-ui/react/drawer",
      "@base-ui/react/toast",
      "@tanstack/hotkeys",
      "sonner",
      "@storybook/react-vite",
      "react-dom/client",
      "react-dom/server",
      "@base-ui/react/button",
      "@base-ui/react/context-menu",
      "@base-ui/react/menu",
      "@base-ui/react/tooltip",
      "@headless-tree/core",
      "@headless-tree/react",
      "@base-ui/react/use-render",
      "@base-ui/react/merge-props",
      "axe-core",
    ],
  },
  plugins: [react(), tailwindcss()],
  test: {
    name: "native-browser",
    attachmentsDir: ".tmp/native-browser-attachments",
    // Polling stops as soon as it succeeds. The default of one second is too short while the machine is busy.
    expect: { poll: { timeout: 10_000 } },
    include: [
      "src/components/__tests__/!(Carousel).test.tsx",
      "src/components/carousel/__tests__/Carousel.test.tsx",
      "src/components/data-grid/__tests__/*.test.ts",
      "src/components/image-viewer/__tests__/*.test.{ts,tsx}",
      "src/components/text-diff/__tests__/*.test.ts",
      "src/format/__tests__/*.test.ts",
      "src/hooks/__tests__/*.test.ts",
      "src/utils/__tests__/*.test.ts",
      "src/testing/__tests__/*.test.tsx",
      "src/components/{command-core,shortcuts,command-palette}/__tests__/*.test.{ts,tsx}",
      "src/components/reconnecting-stream/__tests__/*.test.ts",
      "src/components/reconnecting-stream/hooks/__tests__/*.test.ts",
      "src/components/assistant-ui/hooks/__tests__/*.test.ts",
      "src/components/assistant-ui/hooks/__tests__/*.test.tsx",
      "src/components/assistant-ui/utils/__tests__/*.test.ts",
      "src/components/assistant-ui/native/__tests__/*.test.ts",
      ".storybook/__tests__/*.test.tsx",
    ],
    browser: {
      enabled: true,
      headless: true,
      screenshotDirectory: ".tmp/native-browser-screenshots",
      commands: {
        treeDropGeometry,
        treeHoverDrag,
        emulateForcedColors,
        emulateContrast,
        emulateColorScheme,
        nativeScrub,
        nativeSwipe,
        nativeWheel,
        nativeTouch,
        beginResourceRequests,
        endResourceRequests,
      },
      provider: playwright(),
      instances: [
        { browser: "chromium" },
        {
          browser: "chromium",
          name: "native-reduced-motion",
          include: ["src/components/__tests__/Carousel.test.tsx"],
          provider: playwright({ contextOptions: { reducedMotion: "reduce" } }),
        },
        {
          browser: "webkit",
          include: [
            "src/components/__tests__/Drawer.test.tsx",
            "src/components/__tests__/FocusRingPaint.test.tsx",
            "src/components/__tests__/ThreadComposer.test.tsx",
            "src/components/carousel/__tests__/Carousel.test.tsx",
          ],
        },
      ],
    },
  },
});
