import type { Frame, Page } from "playwright";
import type { emulateColorScheme } from "../emulateColorScheme.ts";
import type { emulateContrast } from "../emulateContrast.ts";
import type { emulateForcedColors } from "../emulateForcedColors.ts";
import type { nativeScrub } from "../nativeScrub.ts";
import type { nativeSwipe } from "../nativeSwipe.ts";
import type { nativeWheel } from "../nativeWheel.ts";
import type { nativeTouch } from "../nativeTouch.ts";
import type { treeDropGeometry } from "../treeDropGeometry.ts";
import type { treeHoverDrag } from "../treeHoverDrag.ts";

export interface IBrowserCommandContext {
  page: Page;
  iframe: Frame;
}

export type BrowserCommand<TArgs extends unknown[] = unknown[], TReturn = unknown> = (
  ctx: IBrowserCommandContext,
  ...args: TArgs
) => Promise<TReturn> | TReturn;

type CommandFn<T> = T extends (ctx: never, ...args: infer A) => infer R ? (...args: A) => Promise<Awaited<R>> : never;

export interface IBrowserCommands {
  emulateColorScheme: CommandFn<typeof emulateColorScheme>;
  emulateContrast: CommandFn<typeof emulateContrast>;
  emulateForcedColors: CommandFn<typeof emulateForcedColors>;
  nativeScrub: CommandFn<typeof nativeScrub>;
  nativeSwipe: CommandFn<typeof nativeSwipe>;
  nativeWheel: CommandFn<typeof nativeWheel>;
  nativeTouch: (...args: Parameters<CommandFn<typeof nativeTouch>>) => Promise<void>;
  beginResourceRequests: (pattern?: string) => Promise<void>;
  endResourceRequests: () => Promise<string[]>;
  treeDropGeometry: CommandFn<typeof treeDropGeometry>;
  treeHoverDrag: CommandFn<typeof treeHoverDrag>;
}
