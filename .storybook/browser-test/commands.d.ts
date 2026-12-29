import type { CommandFn } from "@alexgorbatchev/bun-browser-test/commands";
import type { emulateColorScheme } from "../emulateColorScheme.ts";
import type { emulateContrast } from "../emulateContrast.ts";
import type { emulateForcedColors } from "../emulateForcedColors.ts";
import type { emulatePrint } from "../emulatePrint.ts";
import type { nativeScrub } from "../nativeScrub.ts";
import type { nativeSwipe } from "../nativeSwipe.ts";
import type { nativeTouch } from "../nativeTouch.ts";
import type { nativeWheel } from "../nativeWheel.ts";
import type { printedPageCount } from "../printedPageCount.ts";
import type { treeDropGeometry } from "../treeDropGeometry.ts";
import type { treeHoverDrag } from "../treeHoverDrag.ts";

declare module "@alexgorbatchev/bun-browser-test/commands" {
  interface IBrowserCommands {
    emulateColorScheme: CommandFn<typeof emulateColorScheme>;
    emulateContrast: CommandFn<typeof emulateContrast>;
    emulateForcedColors: CommandFn<typeof emulateForcedColors>;
    emulatePrint: CommandFn<typeof emulatePrint>;
    nativeScrub: CommandFn<typeof nativeScrub>;
    nativeSwipe: CommandFn<typeof nativeSwipe>;
    nativeWheel: CommandFn<typeof nativeWheel>;
    nativeTouch: (...args: Parameters<CommandFn<typeof nativeTouch>>) => Promise<void>;
    beginResourceRequests: (pattern?: string) => Promise<void>;
    endResourceRequests: () => Promise<string[]>;
    printedPageCount: CommandFn<typeof printedPageCount>;
    treeDropGeometry: CommandFn<typeof treeDropGeometry>;
    treeHoverDrag: CommandFn<typeof treeHoverDrag>;
  }
}
