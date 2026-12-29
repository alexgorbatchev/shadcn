import { defineConfig } from "@alexgorbatchev/bun-browser-test";
import { emulateColorScheme } from "./.storybook/emulateColorScheme.ts";
import { emulateContrast } from "./.storybook/emulateContrast.ts";
import { emulateForcedColors } from "./.storybook/emulateForcedColors.ts";
import { emulatePrint } from "./.storybook/emulatePrint.ts";
import { beginResourceRequests, endResourceRequests } from "./.storybook/nativeResourceRequests.js";
import { nativeScrub } from "./.storybook/nativeScrub.ts";
import { nativeSwipe } from "./.storybook/nativeSwipe.ts";
import { nativeTouch } from "./.storybook/nativeTouch.ts";
import { nativeWheel } from "./.storybook/nativeWheel.ts";
import { printedPageCount } from "./.storybook/printedPageCount.ts";
import { treeDropGeometry } from "./.storybook/treeDropGeometry.ts";
import { treeHoverDrag } from "./.storybook/treeHoverDrag.ts";

const NATIVE_GLOBS = [
  "src/components/__tests__/*.test.tsx",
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
];

const commands = {
  emulateColorScheme: emulateColorScheme as never,
  emulateContrast: emulateContrast as never,
  emulateForcedColors: emulateForcedColors as never,
  emulatePrint: emulatePrint as never,
  printedPageCount: printedPageCount as never,
  nativeScrub: nativeScrub as never,
  nativeSwipe: nativeSwipe as never,
  nativeWheel: nativeWheel as never,
  nativeTouch: nativeTouch as never,
  beginResourceRequests: beginResourceRequests as never,
  endResourceRequests: endResourceRequests as never,
  treeDropGeometry: treeDropGeometry as never,
  treeHoverDrag: treeHoverDrag as never,
};

const aliases = {
  "@alexgorbatchev/shadcn": "src/index.ts",
  "@alexgorbatchev/shadcn/theme.css": "src/theme.css",
};

function transformPrototypeWorkbench(code: string, filePath: string): string {
  if (!filePath.endsWith("/templates/prototype/src/components/Workbench.tsx")) return code;
  return code.replace(
    /const prototypeContext = import\.meta\.webpackContext\([\s\S]*?\}\);/,
    `const __globs = import.meta.glob("../prototypes/*/prototype.ts", { eager: true });\nconst prototypeContext = Object.assign((k: string) => __globs[k], { keys: () => Object.keys(__globs) });`,
  );
}

export default defineConfig({
  defaultSuite: "native",
  suites: {
    native: {
      include: NATIVE_GLOBS,
      css: ".storybook/preview.css",
      reducedMotion: ["src/components/__tests__/Carousel.test.tsx"],
      aliases,
      commands,
      transform: transformPrototypeWorkbench,
      staticDirs: ["src"],
      coverage: {
        root: "src",
        outFile: ".tmp/coverage/native/coverage-final.json",
      },
    },
    prototype: {
      include: [".storybook/__tests__/PrototypeWorkbench.test.tsx"],
      css: ".storybook/preview.css",
      aliases,
      commands,
      transform: transformPrototypeWorkbench,
      staticDirs: ["src"],
      coverage: {
        root: "templates/prototype/src",
        outFile: `${process.env.SHADCN_TEST_ROOT ?? ".tmp"}/prototype-coverage/coverage-final.json`,
        thresholds: { statements: 90, branches: 90, functions: 90, lines: 90 },
      },
    },
  },
});
